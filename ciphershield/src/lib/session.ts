import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import type { UserRole } from "@/types";

export async function getSession() {
  return auth();
}

export async function requireAuth(allowedRoles?: UserRole[]) {
  const session = await auth();
  if (!session?.user) {
    redirect("/login");
  }
  if (allowedRoles && !allowedRoles.includes(session.user.role)) {
    redirect("/dashboard");
  }
  return session;
}

export async function requireAdmin() {
  return requireAuth(["admin"]);
}

export async function requireClient() {
  return requireAuth(["client", "admin"]);
}

export function hasPermission(role: UserRole, permission: string): boolean {
  if (role === "admin") return true;
  if (role === "client") {
    const clientPermissions = [
      "read:public",
      "read:dashboard",
      "write:enrollment",
      "read:messages",
      "write:messages",
      "read:resources",
      "download:resources",
    ];
    return clientPermissions.includes(permission);
  }
  return permission === "read:public";
}
