import User from "../models/User.js";
import Appointment from "../models/Appointment.js";
import Blog from "../models/Blog.js";
import Mother from "../models/Mother.js";

/**
 * GET /api/admin/stats
 */
export const getAdminStats = async (req, res) => {
  try {
    const [
      totalUsers,
      totalAppointments,
      blogPosts,
      totalMothers,
      totalDoctors,
      totalMidwives,
      recentUsers,
    ] = await Promise.all([
      User.countDocuments(),
      Appointment.countDocuments(),
      Blog.countDocuments(),
      Mother.countDocuments(),
      User.countDocuments({ role: "doctor" }),
      User.countDocuments({ role: "midwife" }),
      User.find().sort({ createdAt: -1 }).limit(5).select("name email role"),
    ]);

    res.json({
      totalUsers,
      totalAppointments,
      blogPosts,
      totalMothers,
      totalDoctors,
      totalMidwives,
      recentUsers,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
