import express from "express";
import { authenticate, authorize } from "../middleware/auth.js";
import {
  getAllDoctors,
  getAllMidwives,
  getLoggedInUser,
} from "../controllers/userController.js";

const router = express.Router();

// Get logged-in user profile (optional but useful)
router.get("/me", authenticate, getLoggedInUser);

// Get all doctors
router.get(
  "/doctors",
  authenticate,
  authorize(["mother", "midwife", "admin"]),
  getAllDoctors
);

// Get all midwives
router.get(
  "/midwives",
  authenticate,
  authorize(["mother", "doctor", "admin"]),
  getAllMidwives
);

export default router;
