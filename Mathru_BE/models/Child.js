import mongoose from "mongoose";
const { Schema } = mongoose;

const ChildSchema = new Schema(
  {
    name: { type: String, required: true },
    birthDate: Date,
    gender: String,
    mother: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Mother",
      required: true,
    },
    // Other child-specific fields
  },
  { timestamps: true }
);

export default mongoose.model("Child", ChildSchema);
