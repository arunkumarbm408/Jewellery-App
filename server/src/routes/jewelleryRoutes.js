import { Router } from "express";
import {
  createJewellery,
  deleteJewellery,
  getCategories,
  getJewellery,
  getJewelleryById,
  updateJewellery
} from "../controllers/jewelleryController.js";
import { upload } from "../middleware/upload.js";
import { adminOnly, protect } from "../middleware/auth.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const router = Router();

router.get("/categories", asyncHandler(getCategories));
router.get("/", asyncHandler(getJewellery));
router.get("/:id", asyncHandler(getJewelleryById));
router.post("/", protect, adminOnly, upload.single("image"), asyncHandler(createJewellery));
router.put("/:id", protect, adminOnly, upload.single("image"), asyncHandler(updateJewellery));
router.delete("/:id", protect, adminOnly, asyncHandler(deleteJewellery));

export default router;