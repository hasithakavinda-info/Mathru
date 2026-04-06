import mongoose from "mongoose";

const healthRecordSchema = new mongoose.Schema(
  {
    mother: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Mother",
      required: true,
    },
    addedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    date: {
      type: Date,
      default: Date.now, // or make this required depending on how you're handling visit date
    },
    poa: {
      type: String, // Period of Amenorrhea (e.g., "16 weeks")
    },
    pallor: {
      type: String, // e.g., "Present", "Absent"
    },
    oedema: {
      type: String, // e.g., "Mild", "Severe", "None"
    },
    bloodPressure: {
      type: String, // BP
    },
    fundalHeight: {
      type: String, // e.g., "20 cm"
    },
    foetalLie: {
      type: String, // e.g., "Longitudinal", "Transverse"
    },
    presentation: {
      type: String, // e.g., "Cephalic", "Breech"
    },
    fetalHeartRate: {
      type: String, // FM/FHS — Fetal Movement / Fetal Heart Sound
    },
    notes: {
      type: String,
    },
  },
  { timestamps: true }
);

const HealthRecord = mongoose.model("HealthRecord", healthRecordSchema);
export default HealthRecord;
