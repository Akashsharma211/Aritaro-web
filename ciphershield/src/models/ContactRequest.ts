import mongoose, { Schema, Document, Model } from "mongoose";
import type { ContactStatus, ContactType } from "@/types";

export interface IContactRequest extends Document {
  type: ContactType;
  name: string;
  email: string;
  company?: string;
  phone?: string;
  subject?: string;
  message: string;
  service?: string;
  status: ContactStatus;
  adminNotes?: string;
  createdAt: Date;
  updatedAt: Date;
}

const ContactRequestSchema = new Schema<IContactRequest>(
  {
    type: {
      type: String,
      enum: ["contact", "quote", "audit"],
      default: "contact",
    },
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, lowercase: true, trim: true },
    company: { type: String, trim: true },
    phone: { type: String, trim: true },
    subject: { type: String, trim: true },
    message: { type: String, required: true },
    service: { type: String, trim: true },
    status: {
      type: String,
      enum: ["new", "in_progress", "resolved"],
      default: "new",
    },
    adminNotes: { type: String },
  },
  { timestamps: true }
);

ContactRequestSchema.index({ status: 1, type: 1 });

const ContactRequest: Model<IContactRequest> =
  mongoose.models.ContactRequest ||
  mongoose.model<IContactRequest>("ContactRequest", ContactRequestSchema);

export default ContactRequest;
