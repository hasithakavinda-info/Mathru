import express from "express";
import {
  sendMessage,
  getConversation,
  getChatUsers,
  markMessagesAsRead,
} from "../controllers/messageController.js";

import { authenticate } from "../middleware/auth.js";

const router = express.Router();

// Order matters!
router.post("/", authenticate, sendMessage);

// ✅ Place static route first
router.get("/chats", authenticate, getChatUsers);

// ✅ Then dynamic route
router.get("/:otherUserId", authenticate, getConversation);

router.patch("/read/:senderId", authenticate, markMessagesAsRead);

export default router;
