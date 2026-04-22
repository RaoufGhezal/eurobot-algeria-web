import { Document, model, Schema } from "mongoose";

export interface ISession extends Document {
  createdAt: Date;
  expiresAt: Date;
  type: "admin";
}

const SessionSchema = new Schema<ISession>({
  type: {
    type: String,
    enum: ["admin"],
    required: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
    required: true,
  },
  expiresAt: {
    type: Date,
    default: () => new Date(Date.now() + 8 * 60 * 60 * 1000), // 8h
    required: true,
  },
});

export const Session = model<ISession>("session", SessionSchema);
