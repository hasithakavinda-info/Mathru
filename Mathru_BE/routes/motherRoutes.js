import express from "express";
import {
  createMother,
  getMothersByMidwife,
  getMotherById,
  updateMother,
  deleteMother,
  getLoggedInMotherProfile,
  getAllMothersForDoctor,
} from "../controllers/motherController.js";

import { authenticate, authorize } from "../middleware/auth.js";

const router = express.Router();

// All routes are protected and midwife-only unless noted
router.post("/", authenticate, authorize(["midwife"]), createMother);
router.get("/", authenticate, authorize(["midwife"]), getMothersByMidwife);
router.get(
  "/me",
  authenticate,
  authorize(["mother"]),
  getLoggedInMotherProfile
);

router.get(
  "/all",
  authenticate,
  authorize(["doctor", "admin"]),
  getAllMothersForDoctor
);

router.get(
  "/:id",
  authenticate,
  authorize(["midwife", "doctor", "admin", "mother"]),
  getMotherById
);

router.put("/:id", authenticate, authorize(["midwife", "admin"]), updateMother);
router.delete("/:id", authenticate, authorize(["midwife"]), deleteMother);

export default router;
