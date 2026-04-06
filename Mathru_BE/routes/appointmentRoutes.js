import express from "express";
import {
  createAppointment,
  getAppointmentsByMother,
  getAppointmentsByDoctor,
  updateAppointmentStatus,
  deleteAppointment,
  getAppointmentsByMidwife,
  getAppointmentStats,
} from "../controllers/appointmentController.js";

import { authenticate, authorize } from "../middleware/auth.js";

const router = express.Router();

router.post("/", authenticate, authorize(["mother"]), createAppointment);

router.get(
  "/mother",
  authenticate,
  authorize(["mother"]),
  getAppointmentsByMother
);

router.get(
  "/doctor",
  authenticate,
  authorize(["doctor"]),
  getAppointmentsByDoctor
);
router.get(
  "/midwife",
  authenticate,
  authorize(["midwife"]),
  getAppointmentsByMidwife
);

router.put(
  "/:id",
  authenticate,
  authorize(["doctor", "midwife"]),
  updateAppointmentStatus
);

router.delete(
  "/:id",
  authenticate,
  authorize(["doctor", "mother", "admin"]),
  deleteAppointment
);

router.get(
  "/stats",
  authenticate,
  authorize(["doctor", "midwife", "mother"]),
  getAppointmentStats
);

export default router;
