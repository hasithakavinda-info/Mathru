import User from "../models/User.js";
import Mother from "../models/Mother.js";
import Blog from "../models/Blog.js";
import HealthRecord from "../models/HealthRecord.js";

// Combined search by role
export const searchByRole = async (req, res) => {
  try {
    const query = req.query.q;
    const role = req.user.role;

    if (!query)
      return res.status(400).json({ error: "Search query is required" });

    let results = {};

    if (role === "admin") {
      const users = await User.find({
        name: { $regex: query, $options: "i" },
      }).select("name email role");

      const blogs = await Blog.find({
        title: { $regex: query, $options: "i" },
      });

      results = { users, blogs };
    }

    if (role === "midwife") {
      const mothers = await Mother.find({
        $or: [
          { age: { $regex: query, $options: "i" } },
          { bloodType: { $regex: query, $options: "i" } },
        ],
      }).populate("user", "name email");

      const blogs = await Blog.find({
        title: { $regex: query, $options: "i" },
      });

      results = { mothers, blogs };
    }

    if (role === "mother") {
      const records = await HealthRecord.find({
        $or: [
          { poa: { $regex: query, $options: "i" } },
          { bloodPressure: { $regex: query, $options: "i" } },
        ],
      });

      const blogs = await Blog.find({
        title: { $regex: query, $options: "i" },
      });

      results = { records, blogs };
    }

    if (role === "doctor") {
      const mothers = await Mother.find({
        $or: [
          { age: { $regex: query, $options: "i" } },
          { bloodType: { $regex: query, $options: "i" } },
        ],
      }).populate("user", "name email");

      results = { mothers };
    }

    res.json(results);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
