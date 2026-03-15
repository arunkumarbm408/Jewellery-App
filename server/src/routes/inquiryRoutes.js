import { Router } from "express";
import {
  createInquiry,
  getInquiries,
  updateInquiryStatus
} from "../controllers/inquiryController.js";
import { adminOnly, protect } from "../middleware/auth.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const router = Router();

router.get("/", protect, adminOnly, asyncHandler(getInquiries));
router.post("/", asyncHandler(createInquiry));
router.patch("/:id", protect, adminOnly, asyncHandler(updateInquiryStatus));

export default router;