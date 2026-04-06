import mongoose from "mongoose";
const doctorSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    name: String,
    specialization: String,
  },
  { timestamps: true }
);
export default mongoose.model("Doctor", doctorSchema);
