import mongoose from "mongoose";
const midwifeSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    name: String,
    qualifications: String,
  },
  { timestamps: true }
);
export default mongoose.model("Midwife", midwifeSchema);
