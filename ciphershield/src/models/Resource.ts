import mongoose, { Schema, Document, Model, Types } from "mongoose";

export type ResourceType =
  | "whitepaper"
  | "sample_report"
  | "checklist"
  | "pdf"
  | "other";

export interface IResource extends Document {
  title: string;
  description: string;
  type: ResourceType;
  fileUrl: string;
  fileSize: number;
  requiresAuth: boolean;
  downloadCount: number;
  uploadedBy: Types.ObjectId;
  isPublished: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const ResourceSchema = new Schema<IResource>(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    type: {
      type: String,
      enum: ["whitepaper", "sample_report", "checklist", "pdf", "other"],
      default: "pdf",
    },
    fileUrl: { type: String, required: true },
    fileSize: { type: Number, default: 0 },
    requiresAuth: { type: Boolean, default: true },
    downloadCount: { type: Number, default: 0 },
    uploadedBy: { type: Schema.Types.ObjectId, ref: "User", required: true },
    isPublished: { type: Boolean, default: true },
  },
  { timestamps: true }
);

const Resource: Model<IResource> =
  mongoose.models.Resource ||
  mongoose.model<IResource>("Resource", ResourceSchema);

export default Resource;
