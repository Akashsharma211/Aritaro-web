import mongoose, { Schema, Document, Model } from "mongoose";

export interface IService extends Document {
  name: string;
  slug: string;
  description: string;
  shortDescription: string;
  price: number;
  duration: string;
  icon: string;
  overview: string;
  methodology: string[];
  scope: string[];
  deliverables: string[];
  standards: string[];
  sampleFindings: string[];
  faqs: { question: string; answer: string }[];
  isPublished: boolean;
  image?: string;
  pdfUrl?: string;
  createdAt: Date;
  updatedAt: Date;
}

const ServiceSchema = new Schema<IService>(
  {
    name: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true },
    description: { type: String, required: true },
    shortDescription: { type: String, required: true },
    price: { type: Number, required: true, default: 0 },
    duration: { type: String, default: "2-4 weeks" },
    icon: { type: String, default: "shield" },
    overview: { type: String, required: true },
    methodology: [{ type: String }],
    scope: [{ type: String }],
    deliverables: [{ type: String }],
    standards: [{ type: String }],
    sampleFindings: [{ type: String }],
    faqs: [
      {
        question: { type: String, required: true },
        answer: { type: String, required: true },
      },
    ],
    isPublished: { type: Boolean, default: true },
    image: { type: String },
    pdfUrl: { type: String },
  },
  { timestamps: true }
);

const Service: Model<IService> =
  mongoose.models.Service ||
  mongoose.model<IService>("Service", ServiceSchema);

export default Service;
