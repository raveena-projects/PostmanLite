import mongoose from "mongoose";
import { env } from "./env";

export const connectDb = async () => {
  if (!env.mongoUri) throw new Error("MONGO_URI missing");
  await mongoose.connect(env.mongoUri);
};
