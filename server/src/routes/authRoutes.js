import { Router } from "express";
import { asyncHandler } from "../utils/asyncHandler.js";
import {
  getMe,
  loginAdmin,
  loginUser,
  registerUser,
  requestOtp,
  resetPasswordWithOtp,
  verifyOtpLogin
} from "../controllers/authController.js";
import { protect } from "../middleware/auth.js";

const router = Router();

router.post("/register", asyncHandler(registerUser));
router.post("/login", asyncHandler(loginUser));
router.post("/admin/login", asyncHandler(loginAdmin));
router.post("/otp/request", asyncHandler(requestOtp));
router.post("/otp/verify-login", asyncHandler(verifyOtpLogin));
router.post("/password/reset", asyncHandler(resetPasswordWithOtp));
router.get("/me", protect, asyncHandler(getMe));

export default router;