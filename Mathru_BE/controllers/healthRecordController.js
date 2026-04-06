import HealthRecord from "../models/HealthRecord.js";
import Mother from "../models/Mother.js";

/**
 * Create new health record (midwife/doctor)
 * POST /api/records/:motherId
 */
export const createHealthRecord = async (req, res) => {
  try {
    const {
      poa,
      pallor,
      oedema,
      bloodPressure,
      fundalHeight,
      foetalLie,
      presentation,
      fetalHeartRate,
      notes,
    } = req.body;

    const { motherId } = req.params;
    const addedBy = req.user.id;

    const mother = await Mother.findById(motherId);
    if (!mother) return res.status(404).json({ message: "Mother not found" });

    const record = await HealthRecord.create({
      mother: motherId,
      addedBy,
      poa,
      pallor,
      oedema,
      bloodPressure,
      fundalHeight,
      foetalLie,
      presentation,
      fetalHeartRate,
      notes,
    });

    res.status(201).json({ message: "Health record added", record });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/**
 * Get all health records for a mother
 * GET /api/records/mother/:motherId
 */
export const getRecordsByMother = async (req, res) => {
  try {
    const { motherId } = req.params;

    const records = await HealthRecord.find({ mother: motherId })
      .sort({ date: -1 })
      .populate("addedBy", "name role");

    res.json(records);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/**
 * Update a health record
 * PUT /api/records/:recordId
 */
export const updateHealthRecord = async (req, res) => {
  try {
    const { recordId } = req.params;
    const updates = req.body;

    const record = await HealthRecord.findByIdAndUpdate(recordId, updates, {
      new: true,
    });
    if (!record) return res.status(404).json({ message: "Record not found" });

    res.json({ message: "Health record updated", record });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/**
 * Delete a health record
 * DELETE /api/records/:recordId
 */
export const deleteHealthRecord = async (req, res) => {
  try {
    const { recordId } = req.params;

    const record = await HealthRecord.findById(recordId);
    if (!record) return res.status(404).json({ message: "Record not found" });

    await record.deleteOne();
    res.json({ message: "Health record deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
