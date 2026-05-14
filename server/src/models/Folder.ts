import { Schema, model, Document, Types } from "mongoose";

export interface IFolder extends Document {
  name: string;
  userId: Types.ObjectId;
  collectionId: Types.ObjectId;
}

const FolderSchema = new Schema<IFolder>(
  {
    name: { type: String, required: true },
    userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    collectionId: { type: Schema.Types.ObjectId, ref: "Collection", required: true }
  },
  { timestamps: true }
);

export const Folder = model<IFolder>("Folder", FolderSchema);
