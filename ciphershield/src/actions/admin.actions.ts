"use server";

import { auth } from "@/lib/auth";
import User from "@/models/User";
import Service from "@/models/Service";
import Enrollment from "@/models/Enrollment";
import Blog from "@/models/Blog";
import CaseStudy from "@/models/CaseStudy";
import Resource from "@/models/Resource";
import ContactRequest from "@/models/ContactRequest";
import AuditRequest from "@/models/AuditRequest";
import { slugify } from "@/lib/utils";
import { sanitizeInput } from "@/lib/security";
import { initApp } from "@/lib/init";
import { revalidatePath } from "next/cache";
import type { EnrollmentStatus, ContactStatus } from "@/types";

async function requireAdminSession() {
  const session = await auth();
  if (!session?.user || session.user.role !== "admin") {
    throw new Error("Unauthorized");
  }
  return session;
}

export async function getAdminStats() {
  await requireAdminSession();
  await initApp();

  const [totalUsers, totalEnrollments, activeProjects, enrollments] = await Promise.all([
    User.countDocuments({ role: "client" }),
    Enrollment.countDocuments(),
    Enrollment.countDocuments({ status: { $nin: ["completed", "cancelled"] } }),
    Enrollment.find().populate("service", "price").lean(),
  ]);

  const revenue = enrollments.reduce((sum, e) => {
    const service = e.service as { price?: number } | null;
    return sum + (service?.price || 0);
  }, 0);

  const recentEnrollments = await Enrollment.find()
    .populate("user", "name")
    .populate("service", "name")
    .sort({ createdAt: -1 })
    .limit(5)
    .lean();

  type PopulatedEnrollment = {
    _id: { toString(): string };
    user: { name: string } | null;
    service: { name: string } | null;
    createdAt: Date;
  };

  return {
    totalUsers,
    totalEnrollments,
    activeProjects,
    revenue,
    recentActivities: (recentEnrollments as unknown as PopulatedEnrollment[]).map((e) => ({
      id: e._id.toString(),
      type: "enrollment",
      description: `${e.user?.name ?? "User"} enrolled in ${e.service?.name ?? "Service"}`,
      createdAt: e.createdAt.toISOString(),
      user: e.user?.name,
    })),
  };
}

export async function getAllUsers(page = 1, limit = 20, search = "") {
  await requireAdminSession();
  await initApp();

  const filter = search
    ? { $or: [{ name: { $regex: search, $options: "i" } }, { email: { $regex: search, $options: "i" } }] }
    : {};

  const [users, total] = await Promise.all([
    User.find(filter).select("-password").sort({ createdAt: -1 }).skip((page - 1) * limit).limit(limit).lean(),
    User.countDocuments(filter),
  ]);

  return { users, total, page, limit, totalPages: Math.ceil(total / limit) };
}

export async function updateUser(userId: string, data: { name?: string; role?: string; isSuspended?: boolean }) {
  await requireAdminSession();
  await initApp();

  await User.findByIdAndUpdate(userId, {
    ...(data.name && { name: sanitizeInput(data.name) }),
    ...(data.role && { role: data.role }),
    ...(data.isSuspended !== undefined && { isSuspended: data.isSuspended }),
  });

  revalidatePath("/admin/users");
  return { success: true };
}

export async function deleteUser(userId: string) {
  await requireAdminSession();
  await initApp();
  await User.findByIdAndDelete(userId);
  revalidatePath("/admin/users");
  return { success: true };
}

export async function resetUserPassword(userId: string, newPassword: string) {
  await requireAdminSession();
  await initApp();

  const user = await User.findById(userId).select("+password");
  if (!user) return { success: false, error: "User not found" };
  user.password = newPassword;
  await user.save();
  return { success: true };
}

export async function getAllEnrollments(status?: string) {
  await requireAdminSession();
  await initApp();

  const filter = status ? { status: status as EnrollmentStatus } : {};
  return Enrollment.find(filter)
    .populate("user", "name email company")
    .populate("service", "name price")
    .populate("assignedAnalyst", "name email")
    .sort({ createdAt: -1 })
    .lean();
}

export async function createService(data: Record<string, unknown>) {
  await requireAdminSession();
  await initApp();

  const service = await Service.create({
    ...data,
    slug: slugify(data.name as string),
  });

  revalidatePath("/services");
  revalidatePath("/admin/services");
  return { success: true, serviceId: service._id.toString() };
}

export async function updateService(id: string, data: Record<string, unknown>) {
  await requireAdminSession();
  await initApp();

  if (data.name) data.slug = slugify(data.name as string);
  await Service.findByIdAndUpdate(id, data);
  revalidatePath("/services");
  revalidatePath("/admin/services");
  return { success: true };
}

export async function deleteService(id: string) {
  await requireAdminSession();
  await initApp();
  await Service.findByIdAndDelete(id);
  revalidatePath("/admin/services");
  return { success: true };
}

export async function createBlogPost(data: {
  title: string;
  excerpt: string;
  content: string;
  tags?: string[];
  coverImage?: string;
  isPublished?: boolean;
  metaTitle?: string;
  metaDescription?: string;
}) {
  const session = await requireAdminSession();
  await initApp();

  const blog = await Blog.create({
    ...data,
    slug: slugify(data.title),
    author: session.user.id,
    publishedAt: data.isPublished ? new Date() : undefined,
  });

  revalidatePath("/blog");
  revalidatePath("/admin/blog");
  return { success: true, blogId: blog._id.toString() };
}

export async function updateBlogPost(id: string, data: Record<string, unknown>) {
  await requireAdminSession();
  await initApp();

  if (data.title) data.slug = slugify(data.title as string);
  if (data.isPublished) data.publishedAt = new Date();
  await Blog.findByIdAndUpdate(id, data);
  revalidatePath("/blog");
  revalidatePath("/admin/blog");
  return { success: true };
}

export async function deleteBlogPost(id: string) {
  await requireAdminSession();
  await initApp();
  await Blog.findByIdAndDelete(id);
  revalidatePath("/admin/blog");
  return { success: true };
}

export async function createCaseStudy(data: Record<string, unknown>) {
  const session = await requireAdminSession();
  await initApp();

  const cs = await CaseStudy.create({
    ...data,
    slug: slugify(data.title as string),
    author: session.user.id,
  });

  revalidatePath("/case-studies");
  revalidatePath("/admin/case-studies");
  return { success: true, id: cs._id.toString() };
}

export async function updateCaseStudy(id: string, data: Record<string, unknown>) {
  await requireAdminSession();
  await initApp();
  if (data.title) data.slug = slugify(data.title as string);
  await CaseStudy.findByIdAndUpdate(id, data);
  revalidatePath("/case-studies");
  return { success: true };
}

export async function deleteCaseStudy(id: string) {
  await requireAdminSession();
  await initApp();
  await CaseStudy.findByIdAndDelete(id);
  revalidatePath("/admin/case-studies");
  return { success: true };
}

export async function createResource(data: Record<string, unknown>) {
  const session = await requireAdminSession();
  await initApp();

  await Resource.create({ ...data, uploadedBy: session.user.id });
  revalidatePath("/resources");
  revalidatePath("/admin/resources");
  return { success: true };
}

export async function deleteResource(id: string) {
  await requireAdminSession();
  await initApp();
  await Resource.findByIdAndDelete(id);
  revalidatePath("/admin/resources");
  return { success: true };
}

export async function getContactRequests(type?: string, status?: string) {
  await requireAdminSession();
  await initApp();

  const filter: Record<string, string> = {};
  if (type) filter.type = type;
  if (status) filter.status = status;

  return ContactRequest.find(filter).sort({ createdAt: -1 }).lean();
}

export async function getAuditRequests(status?: string) {
  await requireAdminSession();
  await initApp();
  const filter = status ? { status: status as ContactStatus } : {};
  return AuditRequest.find(filter).sort({ createdAt: -1 }).lean();
}

export async function updateContactStatus(id: string, status: string, adminNotes?: string) {
  await requireAdminSession();
  await initApp();
  await ContactRequest.findByIdAndUpdate(id, { status, adminNotes });
  revalidatePath("/admin/contacts");
  return { success: true };
}

export async function updateAuditStatus(id: string, status: string, adminNotes?: string) {
  await requireAdminSession();
  await initApp();
  await AuditRequest.findByIdAndUpdate(id, { status, adminNotes });
  revalidatePath("/admin/contacts");
  return { success: true };
}

export async function getPublishedServices() {
  if (!(await initApp())) return [];
  return Service.find({ isPublished: true }).sort({ name: 1 }).lean();
}

export async function getServiceBySlug(slug: string) {
  if (!(await initApp())) return null;
  return Service.findOne({ slug, isPublished: true }).lean();
}

export async function getPublishedBlogs() {
  if (!(await initApp())) return [];
  return Blog.find({ isPublished: true })
    .populate("author", "name")
    .sort({ publishedAt: -1 })
    .lean();
}

export async function getBlogBySlug(slug: string) {
  if (!(await initApp())) return null;
  return Blog.findOne({ slug, isPublished: true }).populate("author", "name").lean();
}

export async function getPublishedCaseStudies() {
  if (!(await initApp())) return [];
  return CaseStudy.find({ isPublished: true }).sort({ createdAt: -1 }).lean();
}

export async function getCaseStudyBySlug(slug: string) {
  if (!(await initApp())) return null;
  return CaseStudy.findOne({ slug, isPublished: true }).lean();
}

export async function getPublishedResources(requireAuth = false) {
  if (!(await initApp())) return [];
  const filter: Record<string, unknown> = { isPublished: true };
  if (!requireAuth) filter.requiresAuth = false;
  return Resource.find(filter).sort({ createdAt: -1 }).lean();
}
