import Appointment from "../models/Appointment.js";
import User from "../models/User.js";

/**
 * Create a new appointment (Mother)
 * POST /api/appointments/
 */
export const createAppointment = async (req, res) => {
  try {
    const { doctorId, midwifeId, date, reason } = req.body;
    const motherId = req.user.id;

    if (!doctorId && !midwifeId) {
      return res
        .status(400)
        .json({ message: "Doctor or Midwife ID is required" });
    }

    let assignedUser = null;
    let roleType = "";

    if (doctorId) {
      assignedUser = await User.findById(doctorId);
      roleType = "doctor";
      if (!assignedUser || assignedUser.role !== "doctor") {
        return res.status(400).json({ message: "Invalid doctor ID" });
      }
    } else if (midwifeId) {
      assignedUser = await User.findById(midwifeId);
      roleType = "midwife";
      if (!assignedUser || assignedUser.role !== "midwife") {
        return res.status(400).json({ message: "Invalid midwife ID" });
      }
    }

    const appointment = await Appointment.create({
      mother: motherId,
      [roleType]: assignedUser._id,
      date,
      reason,
    });

    res.status(201).json({ message: "Appointment requested", appointment });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/**
 * Get all appointments for the logged-in mother
 * GET /api/appointments/mother
 */
export const getAppointmentsByMother = async (req, res) => {
  try {
    const motherId = req.user.id;
    const appointments = await Appointment.find({ mother: motherId })
      .sort({ date: -1 })
      .populate("doctor", "name email")
      .populate("midwife", "name email");

    res.json(appointments);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/**
 * Get all appointments for the logged-in doctor
 * GET /api/appointments/doctor
 */
export const getAppointmentsByDoctor = async (req, res) => {
  try {
    const doctorId = req.user.id;
    const appointments = await Appointment.find({ doctor: doctorId })
      .sort({ date: 1 })
      .populate("mother", "name email");

    res.json(appointments);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/**
 * Get all appointments for the logged-in midwife
 * GET /api/appointments/midwife
 */

export const getAppointmentsByMidwife = async (req, res) => {
  try {
    const midwifeId = req.user.id;
    const appointments = await Appointment.find({ midwife: midwifeId })
      .sort({ date: 1 })
      .populate("mother", "name email");

    res.json(appointments);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/**
 * Update appointment status (Doctor or Midwife)
 * PUT /api/appointments/:id
 */
export const updateAppointmentStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;
    const userId = req.user.id;
    const userRole = req.user.role;

    if (!["accepted", "rejected"].includes(status)) {
      return res.status(400).json({ message: "Invalid status" });
    }

    const appointment = await Appointment.findById(id);
    if (!appointment) {
      return res.status(404).json({ message: "Appointment not found" });
    }

    // Check if the user is authorized to update this appointment
    if (
      (userRole === "doctor" && appointment.doctor?.toString() !== userId) ||
      (userRole === "midwife" && appointment.midwife?.toString() !== userId)
    ) {
      return res
        .status(403)
        .json({ message: "Not authorized to update this appointment" });
    }

    appointment.status = status;
    await appointment.save();

    res.json({ message: "Appointment status updated", appointment });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/**
 * Delete appointment (optional)
 * DELETE /api/appointments/:id
 */
export const deleteAppointment = async (req, res) => {
  try {
    const { id } = req.params;

    const appointment = await Appointment.findById(id);
    if (!appointment)
      return res.status(404).json({ message: "Appointment not found" });

    await appointment.deleteOne();

    res.json({ message: "Appointment deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET /api/appointments/stats
export const getAppointmentStats = async (req, res) => {
  try {
    const userId = req.user.id;
    const role = req.user.role;

    let filter = {};
    if (role === "doctor") {
      filter.doctor = userId;
    } else if (role === "midwife") {
      filter.midwife = userId;
    } else if (role === "mother") {
      filter.mother = userId;
    }

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const [total, cancelled, todayAppointments] = await Promise.all([
      Appointment.countDocuments({ ...filter }),
      Appointment.countDocuments({ ...filter, status: "rejected" }),
      Appointment.countDocuments({
        ...filter,
        date: { $gte: today, $lt: tomorrow },
      }),
    ]);

    res.json({
      total,
      cancelled,
      today: todayAppointments,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
