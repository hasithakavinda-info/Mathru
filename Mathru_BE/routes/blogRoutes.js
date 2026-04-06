import express from "express";
import {
  createBlog,
  getAllBlogs,
  getBlogById,
  updateBlog,
  deleteBlog,
} from "../controllers/blogController.js";

import { authenticate, authorize } from "../middleware/auth.js";

const router = express.Router();

// Public routes
router.get("/", getAllBlogs);
router.get("/:id", getBlogById);

// Admin-only routes
router.post("/", authenticate, authorize(["admin"]), createBlog);
router.put("/:id", authenticate, authorize(["admin"]), updateBlog);
router.delete("/:id", authenticate, authorize(["admin"]), deleteBlog);

export default router;
