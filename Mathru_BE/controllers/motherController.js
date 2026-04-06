import User from "../models/User.js";
import Mother from "../models/Mother.js";

import bcrypt from "bcryptjs";

/**
 * POST /api/mothers/
 * Only accessible by Midwife (role = 'midwife')
 * Creates a new mother user and associated mother profile
 */
export const createMother = async (req, res) => {
  try {
    const {
      name,
      email,
      password,
      age,
      address,
      bloodType,
      gravida,
      lastMenstruationDate,
      expectedDeliveryDate,
    } = req.body;
    const midwifeId = req.user.id; // from authenticated token

    // Check if email already exists
    const existing = await User.findOne({ email });
    if (existing) {
      return res.status(400).json({ message: "Email already exists" });
    }

    // Hash the password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user account for mother
    const user = new User({
      name,
      email,
      password: hashedPassword,
      role: "mother",
    });
    await user.save();

    // Create mother profile with lastMenstruationDate
    const mother = new Mother({
      user: user._id,
      midwife: midwifeId,
      age,
      address,
      bloodType,
      gravida,
      lastMenstruationDate,
      expectedDeliveryDate,
    });
    await mother.save();

    res.status(201).json({ message: "Mother created successfully", mother });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

/**
 * GET /api/mothers/
 * Get all mothers linked to the logged-in midwife
 */
export const getMothersByMidwife = async (req, res) => {
  try {
    const midwifeId = req.user.id;
    const mothers = await Mother.find({ midwife: midwifeId }).populate(
      "user",
      "name email"
    );
    res.json(mothers);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/**
 * GET /api/mothers/:id
 * Get single mother by ID (for doctor or midwife)
 */
export const getMotherById = async (req, res) => {
  try {
    const mother = await Mother.findById(req.params.id).populate(
      "user",
      "-password"
    );
    if (!mother) return res.status(404).json({ message: "Mother not found" });
    res.json(mother);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/**
 * GET /api/mothers/me
 * Get profile of the logged-in mother
 */
export const getLoggedInMotherProfile = async (req, res) => {
  const userId = req.user.id; // from token
  const mother = await Mother.findOne({ user: userId }).populate(
    "user",
    "-password"
  );
  if (!mother) return res.status(404).json({ message: "Mother not found" });
  res.json(mother);
};

// //**
//  * PUT /api/mothers/:id
//  * Update mother profile (by midwife or admin)
//  *//
export const updateMother = async (req, res) => {
  try {
    const {
      name,
      age,
      address,
      bloodType,
      gravida,
      lastMenstruationDate,
      expectedDeliveryDate,
    } = req.body;

    const mother = await Mother.findById(req.params.id);
    if (!mother) return res.status(404).json({ message: "Mother not found" });

    // Update related User's name
    if (name) {
      const user = await User.findById(mother.user);
      if (user) {
        user.name = name;
        await user.save();
      }
    }

    // Update Mother's profile fields
    mother.age = age ?? mother.age;
    mother.address = address ?? mother.address;
    mother.bloodType = bloodType ?? mother.bloodType;
    mother.gravida = gravida ?? mother.gravida;
    mother.lastMenstruationDate =
      lastMenstruationDate ?? mother.lastMenstruationDate;
    mother.expectedDeliveryDate =
      expectedDeliveryDate ?? mother.expectedDeliveryDate;

    await mother.save();

    res.json({ message: "Mother updated successfully", mother });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/**
 * DELETE /api/mothers/:id
 * Delete a mother (midwife only)
 */
export const deleteMother = async (req, res) => {
  try {
    const mother = await Mother.findById(req.params.id);
    if (!mother) return res.status(404).json({ message: "Mother not found" });

    // Also delete associated user
    await User.findByIdAndDelete(mother.user);
    await mother.deleteOne();

    res.json({ message: "Mother and user deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/**
 * GET /api/mothers/all
 * Get all mothers (for doctor view)
 */
export const getAllMothersForDoctor = async (req, res) => {
  try {
    // Optionally, you could add filters like only active mothers, etc.
    const mothers = await Mother.find().populate("user", "name email");
    res.json(mothers);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
