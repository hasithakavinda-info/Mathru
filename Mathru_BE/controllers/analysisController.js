import User from "../models/User.js";
import Mother from "../models/Mother.js";
import Appointment from "../models/Appointment.js";
import Blog from "../models/Blog.js";
import Message from "../models/Message.js";
import mongoose from "mongoose";

// ---- Admin ----
export const getAdminAnalysis = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalMothers = await User.countDocuments({ role: "mother" });
    const totalDoctors = await User.countDocuments({ role: "doctor" });
    const totalMidwives = await User.countDocuments({ role: "midwife" });
    const totalBlogs = await Blog.countDocuments();
    const totalAppointments = await Appointment.countDocuments();

    res.json({
      totalUsers,
      totalMothers,
      totalDoctors,
      totalMidwives,
      totalBlogs,
      totalAppointments,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ---- Midwife ----
export const getMidwifeAnalysis = async (req, res) => {
  try {
    const midwifeId = req.user.id;
    const assignedMothers = await Mother.countDocuments({ midwife: midwifeId });
    const upcomingAppointments = await Appointment.countDocuments({
      midwife: midwifeId,
      date: { $gte: new Date() },
    });
    const messages = await Message.countDocuments({ receiver: midwifeId });

    res.json({ assignedMothers, upcomingAppointments, messages });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// For appointments per month (for midwife)
export const getMidwifeAppointmentsOverTime = async (req, res) => {
  const midwifeId = req.user.id;
  const pipeline = [
    {
      $match: {
        midwife: new mongoose.Types.ObjectId(midwifeId),
      },
    },
    {
      $group: {
        _id: { $month: "$date" }, // or use { $dateToString: { format: "%Y-%m", date: "$date" } }
        count: { $sum: 1 },
      },
    },
    {
      $sort: { _id: 1 },
    },
  ];

  const stats = await Appointment.aggregate(pipeline);
  res.json(stats);
};

// ---- Doctor ----
export const getDoctorAnalysis = async (req, res) => {
  try {
    const doctorId = req.user.id;
    const appointments = await Appointment.countDocuments({ doctor: doctorId });
    const mothers = await Mother.countDocuments(); // Optional: assigned mothers later

    res.json({ appointments, mothers });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// ---- Mother ----
export const getMotherAnalysis = async (req, res) => {
  try {
    const motherId = req.user.id;
    const myAppointments = await Appointment.find({ mother: motherId });
    const past = myAppointments.filter(
      (a) => new Date(a.date) < new Date()
    ).length;
    const upcoming = myAppointments.filter(
      (a) => new Date(a.date) >= new Date()
    ).length;

    res.json({
      totalAppointments: myAppointments.length,
      pastAppointments: past,
      upcomingAppointments: upcoming,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
