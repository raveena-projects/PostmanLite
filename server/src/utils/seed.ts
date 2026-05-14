import { connectDb } from "../config/db";
import { User } from "../models/User";
import { Collection } from "../models/Collection";
import bcrypt from "bcryptjs";

(async () => {
  await connectDb();
  const hashedPassword = await bcrypt.hash("password123", 10);
  const user = await User.findOneAndUpdate(
    { email: "demo@example.com" },
    { name: "Demo User", email: "demo@example.com", password: hashedPassword },
    { upsert: true, new: true }
  );
  await Collection.findOneAndUpdate({ name: "Sample Collection", userId: user._id }, { name: "Sample Collection", userId: user._id }, { upsert: true });
  console.log("Seed complete");
  process.exit(0);
})();
