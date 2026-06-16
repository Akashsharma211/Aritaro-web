"use server";

import { auth } from "@/lib/auth";
import Message from "@/models/Message";
import Notification from "@/models/Notification";
import User from "@/models/User";
import { messageSchema } from "@/lib/validations";
import { sanitizeInput } from "@/lib/security";
import { initApp } from "@/lib/init";
import { revalidatePath } from "next/cache";

export async function sendMessage(formData: FormData) {
  const session = await auth();
  if (!session?.user) return { success: false, error: "Unauthorized" };

  const raw = {
    receiverId: formData.get("receiverId") as string,
    content: formData.get("content") as string,
    enrollmentId: (formData.get("enrollmentId") as string) || undefined,
  };

  const parsed = messageSchema.safeParse(raw);
  if (!parsed.success) {
    return { success: false, error: parsed.error.issues[0]?.message };
  }

  await initApp();

  const message = await Message.create({
    sender: session.user.id,
    receiver: parsed.data.receiverId,
    content: sanitizeInput(parsed.data.content),
    enrollment: parsed.data.enrollmentId || undefined,
  });

  await Notification.create({
    user: parsed.data.receiverId,
    title: "New Message",
    message: `${session.user.name} sent you a message`,
    type: "info",
    link: session.user.role === "admin" ? "/dashboard/messages" : "/dashboard/messages",
  });

  revalidatePath("/dashboard/messages");
  revalidatePath("/admin/messages");
  return { success: true, messageId: message._id.toString() };
}

export async function getMessages(otherUserId?: string) {
  const session = await auth();
  if (!session?.user) return [];

  await initApp();

  const filter = otherUserId
    ? {
        $or: [
          { sender: session.user.id, receiver: otherUserId },
          { sender: otherUserId, receiver: session.user.id },
        ],
      }
    : {
        $or: [
          { sender: session.user.id },
          { receiver: session.user.id },
        ],
      };

  return Message.find(filter)
    .populate("sender", "name email avatar role")
    .populate("receiver", "name email avatar role")
    .sort({ createdAt: 1 })
    .lean();
}

export async function markMessagesAsRead(senderId: string) {
  const session = await auth();
  if (!session?.user) return;

  await initApp();

  await Message.updateMany(
    { sender: senderId, receiver: session.user.id, isRead: false },
    { isRead: true, readAt: new Date() }
  );
}

export async function getAdminForMessaging() {
  await initApp();
  return User.findOne({ role: "admin" }).select("name email avatar _id").lean();
}

export async function getNotifications() {
  const session = await auth();
  if (!session?.user) return [];

  await initApp();

  return Notification.find({ user: session.user.id })
    .sort({ createdAt: -1 })
    .limit(50)
    .lean();
}

export async function markNotificationRead(id: string) {
  const session = await auth();
  if (!session?.user) return;

  await initApp();
  await Notification.findOneAndUpdate(
    { _id: id, user: session.user.id },
    { isRead: true }
  );
}

export async function markAllNotificationsRead() {
  const session = await auth();
  if (!session?.user) return;

  await initApp();
  await Notification.updateMany(
    { user: session.user.id, isRead: false },
    { isRead: true }
  );
}
