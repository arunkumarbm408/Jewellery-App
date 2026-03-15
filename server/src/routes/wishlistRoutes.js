import { Router } from "express";
import {
  addToWishlist,
  getWishlist,
  removeFromWishlist
} from "../controllers/wishlistController.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const router = Router();

router.get("/:sessionId", asyncHandler(getWishlist));
router.post("/", asyncHandler(addToWishlist));
router.delete("/", asyncHandler(removeFromWishlist));

export default router;