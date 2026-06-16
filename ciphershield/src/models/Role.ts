import mongoose, { Schema, Document, Model } from "mongoose";
import type { UserRole } from "@/types";

export interface IRole extends Document {
  name: UserRole;
  permissions: string[];
  description: string;
  createdAt: Date;
  updatedAt: Date;
}

const RoleSchema = new Schema<IRole>(
  {
    name: {
      type: String,
      enum: ["guest", "client", "admin"],
      required: true,
      unique: true,
    },
    permissions: [{ type: String }],
    description: { type: String, required: true },
  },
  { timestamps: true }
);

const Role: Model<IRole> =
  mongoose.models.Role || mongoose.model<IRole>("Role", RoleSchema);

export default Role;

/** Default RBAC permissions per role */
export const DEFAULT_ROLES = [
  {
    name: "guest" as const,
    permissions: ["read:public"],
    description: "Unauthenticated visitor with public access only",
  },
  {
    name: "client" as const,
    permissions: [
      "read:public",
      "read:dashboard",
      "write:enrollment",
      "read:messages",
      "write:messages",
      "read:resources",
      "download:resources",
    ],
    description: "Registered client with dashboard access",
  },
  {
    name: "admin" as const,
    permissions: ["*"],
    description: "Full administrative access to all platform features",
  },
];
