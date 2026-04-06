import User from "../models/User.js";

// Get all doctors
export const getAllDoctors = async (req, res) => {
  try {
    const doctors = await User.find({ role: "doctor" }).select(
      "name _id email"
    );
    res.json(doctors);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get all midwives
export const getAllMidwives = async (req, res) => {
  try {
    const midwives = await User.find({ role: "midwife" }).select(
      "name _id email"
    );
    res.json(midwives);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// Get currently logged-in user (useful for frontend validation/display)
export const getLoggedInUser = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
