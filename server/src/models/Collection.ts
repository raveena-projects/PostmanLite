import { Schema, model, Document, Types } from "mongoose";

export interface ICollection extends Document {
  name: string;
  userId: Types.ObjectId;
}

const CollectionSchema = new Schema<ICollection>({
  name: { type: String, required: true },
  userId: { type: Schema.Types.ObjectId, ref: "User", required: true }
}, { timestamps: true });

export const Collection = model<ICollection>("Collection", CollectionSchema);
