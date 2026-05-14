import jwt from "jsonwebtoken";
import { env } from "../config/env";

export const signToken = (userId: string) => jwt.sign({ userId }, env.jwtSecret, { expiresIn: "7d" });
export const verifyToken = (token: string) => jwt.verify(token, env.jwtSecret) as { userId: string };
