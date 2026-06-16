import mongoose, { Schema, Document, Model, Types } from "mongoose";
import type { EnrollmentStatus } from "@/types";

export interface IEnrollment extends Document {
  user: Types.ObjectId;
  service: Types.ObjectId;
  status: EnrollmentStatus;
  requirements: string;
  documents: { filename: string; url: string; uploadedAt: Date }[];
  assignedAnalyst?: Types.ObjectId;
  deliverables: { name: string; url: string; uploadedAt: Date }[];
  notes: { content: string; author: Types.ObjectId; createdAt: Date }[];
  reportUrl?: string;
  startDate?: Date;
  completedDate?: Date;
  createdAt: Date;
  updatedAt: Date;
}

const EnrollmentSchema = new Schema<IEnrollment>(
  {
    user: { type: Schema.Types.ObjectId, ref: "User", required: true },
    service: { type: Schema.Types.ObjectId, ref: "Service", required: true },
    status: {
      type: String,
      enum: [
        "submitted",
        "in_review",
        "testing_started",
        "report_preparation",
        "completed",
        "cancelled",
      ],
      default: "submitted",
    },
    requirements: { type: String, default: "" },
    documents: [
      {
        filename: String,
        url: String,
        uploadedAt: { type: Date, default: Date.now },
      },
    ],
    assignedAnalyst: { type: Schema.Types.ObjectId, ref: "User" },
    deliverables: [
      {
        name: String,
        url: String,
        uploadedAt: { type: Date, default: Date.now },
      },
    ],
    notes: [
      {
        content: String,
        author: { type: Schema.Types.ObjectId, ref: "User" },
        createdAt: { type: Date, default: Date.now },
      },
    ],
    reportUrl: { type: String },
    startDate: { type: Date },
    completedDate: { type: Date },
  },
  { timestamps: true }
);

EnrollmentSchema.index({ user: 1, service: 1 });
EnrollmentSchema.index({ status: 1 });

const Enrollment: Model<IEnrollment> =
  mongoose.models.Enrollment ||
  mongoose.model<IEnrollment>("Enrollment", EnrollmentSchema);

export default Enrollment;
