import { Schema, model, Document, Types } from "mongoose";

export interface IHistory extends Document {
  userId: Types.ObjectId;
  requestId: Types.ObjectId;
  status: number;
  responseTime: number;
}

const HistorySchema = new Schema<IHistory>({
  userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
  requestId: { type: Schema.Types.ObjectId, ref: "ApiRequest", required: true },
  status: { type: Number, required: true },
  responseTime: { type: Number, required: true }
}, { timestamps: true });

export const History = model<IHistory>("History", HistorySchema);
