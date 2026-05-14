import { Router } from "express";
import { login, logout, me, signup } from "../controllers/authController";
import { auth } from "../middleware/auth";
import { validate } from "../middleware/validate";
import { loginSchema, signupSchema } from "../utils/validators";

const router = Router();
router.post("/signup", validate(signupSchema), signup);
router.post("/login", validate(loginSchema), login);
router.post("/logout", logout);
router.get("/me", auth, me);
export default router;
