"use server";

import { auth } from "@/lib/auth";
import Enrollment from "@/models/Enrollment";
import Service from "@/models/Service";
import Notification from "@/models/Notification";
import { enrollmentSchema } from "@/lib/validations";
import { sanitizeInput } from "@/lib/security";
import { initApp } from "@/lib/init";
import { revalidatePath } from "next/cache";

export async function enrollInService(formData: FormData) {
  const session = await auth();
  if (!session?.user) return { success: false, error: "Unauthorized" };

  const raw = {
    serviceId: formData.get("serviceId") as string,
    requirements: formData.get("requirements") as string,
  };

  const parsed = enrollmentSchema.safeParse(raw);
  if (!parsed.success) {
    return { success: false, error: parsed.error.issues[0]?.message };
  }

  await initApp();

  const service = await Service.findById(parsed.data.serviceId);
  if (!service) return { success: false, error: "Service not found" };

  const existing = await Enrollment.findOne({
    user: session.user.id,
    service: parsed.data.serviceId,
    status: { $nin: ["completed", "cancelled"] },
  });
  if (existing) {
    return { success: false, error: "You already have an active enrollment for this service." };
  }

  const enrollment = await Enrollment.create({
    user: session.user.id,
    service: parsed.data.serviceId,
    requirements: sanitizeInput(parsed.data.requirements),
    status: "submitted",
  });

  await Notification.create({
    user: session.user.id,
    title: "Enrollment Submitted",
    message: `Your enrollment for ${service.name} has been submitted and is under review.`,
    type: "success",
    link: `/dashboard/enrollments/${enrollment._id}`,
  });

  revalidatePath("/dashboard");
  return { success: true, message: "Enrollment submitted successfully!", enrollmentId: enrollment._id.toString() };
}

export async function getClientEnrollments() {
  const session = await auth();
  if (!session?.user) return [];

  await initApp();

  return Enrollment.find({ user: session.user.id })
    .populate("service", "name slug price duration")
    .populate("assignedAnalyst", "name email")
    .sort({ createdAt: -1 })
    .lean();
}

export async function getEnrollmentById(id: string) {
  const session = await auth();
  if (!session?.user) return null;

  await initApp();

  const enrollment = await Enrollment.findById(id)
    .populate("service")
    .populate("assignedAnalyst", "name email avatar")
    .populate("notes.author", "name")
    .lean();

  if (!enrollment) return null;
  if (
    session.user.role !== "admin" &&
    enrollment.user.toString() !== session.user.id
  ) {
    return null;
  }

  return enrollment;
}

export async function updateEnrollmentStatus(
  enrollmentId: string,
  status: string,
  notes?: string
) {
  const session = await auth();
  if (!session?.user || session.user.role !== "admin") {
    return { success: false, error: "Unauthorized" };
  }

  await initApp();

  const enrollment = await Enrollment.findById(enrollmentId).populate("service", "name");
  if (!enrollment) return { success: false, error: "Enrollment not found" };

  enrollment.status = status as typeof enrollment.status;
  if (status === "testing_started" && !enrollment.startDate) {
    enrollment.startDate = new Date();
  }
  if (status === "completed") {
    enrollment.completedDate = new Date();
  }
  if (notes) {
    enrollment.notes.push({
      content: sanitizeInput(notes),
      author: session.user.id as unknown as import("mongoose").Types.ObjectId,
      createdAt: new Date(),
    });
  }
  await enrollment.save();

  const populatedService = enrollment.service as unknown as { name: string };

  await Notification.create({
    user: enrollment.user,
    title: "Service Status Updated",
    message: `Your ${populatedService.name} enrollment status is now: ${status.replace(/_/g, " ")}`,
    type: "update",
    link: `/dashboard/enrollments/${enrollmentId}`,
  });

  revalidatePath("/admin/enrollments");
  revalidatePath("/dashboard");
  return { success: true };
}

export async function assignAnalyst(enrollmentId: string, analystId: string) {
  const session = await auth();
  if (!session?.user || session.user.role !== "admin") {
    return { success: false, error: "Unauthorized" };
  }

  await initApp();
  await Enrollment.findByIdAndUpdate(enrollmentId, { assignedAnalyst: analystId });
  revalidatePath("/admin/enrollments");
  return { success: true };
}

export async function uploadEnrollmentDocument(
  enrollmentId: string,
  filename: string,
  url: string
) {
  const session = await auth();
  if (!session?.user) return { success: false, error: "Unauthorized" };

  await initApp();

  const enrollment = await Enrollment.findById(enrollmentId);
  if (!enrollment) return { success: false, error: "Not found" };

  if (
    session.user.role !== "admin" &&
    enrollment.user.toString() !== session.user.id
  ) {
    return { success: false, error: "Unauthorized" };
  }

  enrollment.documents.push({ filename, url, uploadedAt: new Date() });
  await enrollment.save();
  return { success: true };
}

export async function uploadReport(
  enrollmentId: string,
  reportUrl: string,
  reportName: string
) {
  const session = await auth();
  if (!session?.user || session.user.role !== "admin") {
    return { success: false, error: "Unauthorized" };
  }

  await initApp();

  const enrollment = await Enrollment.findById(enrollmentId);
  if (!enrollment) return { success: false, error: "Not found" };

  enrollment.reportUrl = reportUrl;
  enrollment.deliverables.push({
    name: reportName,
    url: reportUrl,
    uploadedAt: new Date(),
  });
  await enrollment.save();

  await Notification.create({
    user: enrollment.user,
    title: "Report Available",
    message: `Your security report "${reportName}" is ready for download.`,
    type: "success",
    link: `/dashboard/enrollments/${enrollmentId}`,
  });

  return { success: true };
}

export async function getClientDashboardStats() {
  const session = await auth();
  if (!session?.user) return null;

  await initApp();

  const [active, completed, pending, unreadNotifs, unreadMsgs] = await Promise.all([
    Enrollment.countDocuments({
      user: session.user.id,
      status: { $nin: ["completed", "cancelled"] },
    }),
    Enrollment.countDocuments({ user: session.user.id, status: "completed" }),
    Enrollment.countDocuments({ user: session.user.id, status: "submitted" }),
    Notification.countDocuments({ user: session.user.id, isRead: false }),
    import("@/models/Message").then((m) =>
      m.default.countDocuments({ receiver: session.user.id, isRead: false })
    ),
  ]);

  return {
    activeServices: active,
    completedServices: completed,
    pendingRequests: pending,
    unreadNotifications: unreadNotifs,
    unreadMessages: unreadMsgs,
  };
}
