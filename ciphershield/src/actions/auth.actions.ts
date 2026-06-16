"use server";

import User from "@/models/User";
import { registerSchema } from "@/lib/validations";
import { sendEmail, verificationEmailHtml } from "@/lib/email";
import { generateToken } from "@/lib/utils";
import { rateLimit } from "@/lib/security";
import { sanitizeInput } from "@/lib/security";
import { initApp } from "@/lib/init";

export async function registerUser(formData: FormData) {
  const ip = "register";
  const limit = rateLimit(ip, 5, 3600000);
  if (!limit.success) {
    return { success: false, error: "Too many registration attempts. Try again later." };
  }

  const raw = {
    name: formData.get("name") as string,
    email: formData.get("email") as string,
    password: formData.get("password") as string,
    confirmPassword: formData.get("confirmPassword") as string,
    company: (formData.get("company") as string) || undefined,
    phone: (formData.get("phone") as string) || undefined,
  };

  const parsed = registerSchema.safeParse(raw);
  if (!parsed.success) {
    return { success: false, error: parsed.error.issues[0]?.message };
  }

  if (!(await initApp())) {
    return { success: false, error: "Service temporarily unavailable. Please try again later." };
  }

  const existing = await User.findOne({ email: parsed.data.email });
  if (existing) {
    return { success: false, error: "An account with this email already exists." };
  }

  const verificationToken = generateToken(48);
  const user = await User.create({
    name: sanitizeInput(parsed.data.name),
    email: parsed.data.email.toLowerCase(),
    password: parsed.data.password,
    company: parsed.data.company ? sanitizeInput(parsed.data.company) : undefined,
    phone: parsed.data.phone,
    role: "client",
    verificationToken,
    verificationTokenExpiry: new Date(Date.now() + 24 * 60 * 60 * 1000),
  });

  await sendEmail({
    to: user.email,
    subject: "Verify your CipherShield account",
    html: verificationEmailHtml(user.name, verificationToken),
  });

  return { success: true, message: "Account created! Please check your email to verify." };
}

export async function verifyEmail(token: string) {
  if (!(await initApp())) {
    return { success: false, error: "Service temporarily unavailable. Please try again later." };
  }

  const user = await User.findOne({
    verificationToken: token,
    verificationTokenExpiry: { $gt: new Date() },
  }).select("+verificationToken +verificationTokenExpiry");

  if (!user) {
    return { success: false, error: "Invalid or expired verification link." };
  }

  user.isVerified = true;
  user.verificationToken = undefined;
  user.verificationTokenExpiry = undefined;
  await user.save();

  return { success: true, message: "Email verified successfully! You can now sign in." };
}

export async function forgotPassword(email: string) {
  if (!(await initApp())) {
    return { success: false, error: "Service temporarily unavailable. Please try again later." };
  }

  const user = await User.findOne({ email: email.toLowerCase() });
  if (!user) {
    return { success: true, message: "If an account exists, a reset link has been sent." };
  }

  const resetToken = generateToken(48);
  user.resetPasswordToken = resetToken;
  user.resetPasswordExpiry = new Date(Date.now() + 60 * 60 * 1000);
  await user.save();

  const { resetPasswordEmailHtml } = await import("@/lib/email");
  await sendEmail({
    to: user.email,
    subject: "Reset your CipherShield password",
    html: resetPasswordEmailHtml(user.name, resetToken),
  });

  return { success: true, message: "If an account exists, a reset link has been sent." };
}

export async function resetPassword(token: string, password: string) {
  if (!(await initApp())) {
    return { success: false, error: "Service temporarily unavailable. Please try again later." };
  }

  const user = await User.findOne({
    resetPasswordToken: token,
    resetPasswordExpiry: { $gt: new Date() },
  }).select("+resetPasswordToken +resetPasswordExpiry +password");

  if (!user) {
    return { success: false, error: "Invalid or expired reset link." };
  }

  user.password = password;
  user.resetPasswordToken = undefined;
  user.resetPasswordExpiry = undefined;
  await user.save();

  return { success: true, message: "Password reset successfully!" };
}
