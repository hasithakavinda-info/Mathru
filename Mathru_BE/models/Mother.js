import mongoose from "mongoose";

const motherSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    midwife: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    age: Number,
    address: String,
    bloodType: String,
    gravida: Number,

    lastMenstruationDate: Date, // LMP

    expectedDeliveryDate: Date,

    clinicRecords: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "HealthRecord",
      },
    ],

    reports: [String], // e.g., uploaded file URLs or names
  },
  { timestamps: true }
);

const Mother = mongoose.model("Mother", motherSchema);
export default Mother;
