import express from "express";
import {
  getAdminAnalysis,
  getDoctorAnalysis,
  getMidwifeAnalysis,
  getMotherAnalysis,
  getMidwifeAppointmentsOverTime,
} from "../controllers/analysisController.js";
import { authenticate } from "../middleware/auth.js";

const router = express.Router();

router.get("/admin", authenticate, getAdminAnalysis);
router.get("/doctor", authenticate, getDoctorAnalysis);
router.get("/midwife", authenticate, getMidwifeAnalysis);
router.get(
  "/midwife/getOverTime",
  authenticate,
  getMidwifeAppointmentsOverTime
);
router.get("/mother", authenticate, getMotherAnalysis);

export default router;
