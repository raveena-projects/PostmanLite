import { Schema, model, Document, Types } from "mongoose";

export interface IApiRequest extends Document {
  name: string;
  method: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  url: string;
  queryParams: Record<string, string>;
  headers: Record<string, string>;
  auth: { type: string; token: string };
  bodyType: "json" | "raw";
  body: string;
  collectionId: Types.ObjectId;
  folderId?: Types.ObjectId;
  userId: Types.ObjectId;
}

const ApiRequestSchema = new Schema<IApiRequest>({
  name: { type: String, required: true },
  method: { type: String, enum: ["GET", "POST", "PUT", "PATCH", "DELETE"], required: true },
  url: { type: String, required: true },
  queryParams: { type: Schema.Types.Mixed, default: {} },
  headers: { type: Schema.Types.Mixed, default: {} },
  auth: {
    type: { type: String, default: "none" },
    token: { type: String, default: "" }
  },
  bodyType: { type: String, enum: ["json", "raw"], default: "json" },
  body: { type: String, default: "" },
  collectionId: { type: Schema.Types.ObjectId, ref: "Collection", required: true },
  userId: { type: Schema.Types.ObjectId, ref: "User", required: true }
}, { timestamps: true });

export const ApiRequest = model<IApiRequest>("ApiRequest", ApiRequestSchema);
