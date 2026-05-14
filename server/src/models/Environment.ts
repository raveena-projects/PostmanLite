import { Schema, model, Document, Types } from "mongoose";

export interface IEnvironment extends Document {
  userId: Types.ObjectId;
  name: string;
  variables: Record<string, string>;
}

const EnvironmentSchema = new Schema<IEnvironment>({
  userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
  name: { type: String, required: true },
  variables: { type: Schema.Types.Mixed, default: {} }
}, { timestamps: true });

export const Environment = model<IEnvironment>("Environment", EnvironmentSchema);
