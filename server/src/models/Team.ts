import { Document, model, Schema } from "mongoose";

export interface ITeam extends Document {
  name: string;
  pts: number;
  createdAt: Date;
}
const TeamSchema = new Schema<ITeam>(
  {
    name: {
      type: String,
      required: true,
    },
    pts: {
      type: Number,
      required: true,
    },
  },
  {
    timestamps: true,
  },
);

export default model<ITeam>("Team", TeamSchema);
