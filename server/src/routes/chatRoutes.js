import { Router } from "express";
import { getConversation, sendMessage } from "../controllers/chatController.js";
import { asyncHandler } from "../utils/asyncHandler.js";

const router = Router();

router.get("/:conversationId", asyncHandler(getConversation));
router.post("/", asyncHandler(sendMessage));

export default router;