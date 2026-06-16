import mongoose, { Schema, Document, Model, Types } from "mongoose";

export interface IMessage extends Document {
  sender: Types.ObjectId;
  receiver: Types.ObjectId;
  content: string;
  attachments: {
    filename: string;
    url: string;
    size: number;
    mimeType: string;
  }[];
  isRead: boolean;
  readAt?: Date;
  enrollment?: Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const MessageSchema = new Schema<IMessage>(
  {
    sender: { type: Schema.Types.ObjectId, ref: "User", required: true },
    receiver: { type: Schema.Types.ObjectId, ref: "User", required: true },
    content: { type: String, required: true },
    attachments: [
      {
        filename: String,
        url: String,
        size: Number,
        mimeType: String,
      },
    ],
    isRead: { type: Boolean, default: false },
    readAt: { type: Date },
    enrollment: { type: Schema.Types.ObjectId, ref: "Enrollment" },
  },
  { timestamps: true }
);

MessageSchema.index({ sender: 1, receiver: 1 });
MessageSchema.index({ createdAt: -1 });

const Message: Model<IMessage> =
  mongoose.models.Message ||
  mongoose.model<IMessage>("Message", MessageSchema);

export default Message;
