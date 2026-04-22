import { Document, model, Schema } from "mongoose";

export interface IMatch extends Document {
  teamA: string;
  teamB: string;
  ptsA: number;
  ptsB: number;
  status: string;
  createdAt: Date;
}
const MatchSchema = new Schema<IMatch>(
  {
    teamA: {
      type: String,
      required: true,
    },
    teamB: {
      type: String,
      required: true,
    },
    ptsA: {
      type: Number,
      default: 0,
      required: true,
    },
    ptsB: {
      type: Number,
      default: 0,
      required: true,
    },
    status: {
      type: String,
      enum: ["upcoming", "currently", "finished"],
      required: true,
    },
  },
  {
    timestamps: true,
  },
);

export default model<IMatch>("Match", MatchSchema);
