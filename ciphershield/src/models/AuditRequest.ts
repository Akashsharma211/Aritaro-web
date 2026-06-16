import mongoose, { Schema, Document, Model } from "mongoose";
import type { ContactStatus } from "@/types";

export interface IAuditRequest extends Document {
  name: string;
  email: string;
  company: string;
  website: string;
  phone?: string;
  industry: string;
  employees: string;
  currentSecurity: string;
  concerns: string;
  status: ContactStatus;
  adminNotes?: string;
  createdAt: Date;
  updatedAt: Date;
}

const AuditRequestSchema = new Schema<IAuditRequest>(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, lowercase: true, trim: true },
    company: { type: String, required: true, trim: true },
    website: { type: String, required: true, trim: true },
    phone: { type: String, trim: true },
    industry: { type: String, required: true },
    employees: { type: String, required: true },
    currentSecurity: { type: String, required: true },
    concerns: { type: String, required: true },
    status: {
      type: String,
      enum: ["new", "in_progress", "resolved"],
      default: "new",
    },
    adminNotes: { type: String },
  },
  { timestamps: true }
);

const AuditRequest: Model<IAuditRequest> =
  mongoose.models.AuditRequest ||
  mongoose.model<IAuditRequest>("AuditRequest", AuditRequestSchema);

export default AuditRequest;
