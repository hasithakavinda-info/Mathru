import express from "express";
import {
  createHealthRecord,
  getRecordsByMother,
  updateHealthRecord,
  deleteHealthRecord,
} from "../controllers/healthRecordController.js";

import { authenticate, authorize } from "../middleware/auth.js";

const router = express.Router();

// Create new health record (Midwife/Doctor)
router.post(
  "/:motherId",
  authenticate,
  authorize(["midwife", "doctor"]),
  createHealthRecord
);

// Get all records of a specific mother
router.get(
  "/mother/:motherId",
  authenticate,
  authorize(["midwife", "doctor", "mother"]),
  getRecordsByMother
);

// Update a record
router.put(
  "/:recordId",
  authenticate,
  authorize(["midwife", "doctor"]),
  updateHealthRecord
);

// Delete a record
router.delete(
  "/:recordId",
  authenticate,
  authorize(["midwife", "doctor"]),
  deleteHealthRecord
);

export default router;
