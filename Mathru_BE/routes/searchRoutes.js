import express from "express";
import { searchByRole } from "../controllers/searchController.js";
import { authenticate } from "../middleware/auth.js";

const router = express.Router();

router.get("/", authenticate, searchByRole); // single endpoint

export default router;
