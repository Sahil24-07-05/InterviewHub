const mongoose = require("mongoose");
const InterviewSlot = require("../models/interviewSlot");
const User = mongoose.models.User || require("../models/User");

const createSlot = async (req, res) => {
  try {
    const { startTime, endTime } = req.body;

    // 1. Check required fields
    if (!startTime || !endTime) {
      return res.status(400).json({
        message: "Start time and end time are required",
      });
    }

    // 2. Convert input to Date objects
    const start = new Date(startTime);
    const end = new Date(endTime);

    // 3. Validate date values
    if (isNaN(start.getTime()) || isNaN(end.getTime())) {
      return res.status(400).json({
        message: "Invalid start time or end time",
      });
    }

    // 4. End time must be after start time
    if (end <= start) {
      return res.status(400).json({
        message: "End time must be after start time",
      });
    }

    // 5. Check for overlapping slots
    const overlappingSlot = await InterviewSlot.findOne({
      interviewer: req.user.id,
      startTime: { $lt: end },
      endTime: { $gt: start },
    });

    if (overlappingSlot) {
      return res.status(409).json({
        message: "This slot overlaps with an existing slot",
      });
    }

    // 6. Create the slot
    const slot = await InterviewSlot.create({
      interviewer: req.user.id,
      startTime: start,
      endTime: end,
    });

    // 7. Send success response
    return res.status(201).json({
      message: "Interview slot created successfully",
      slot,
    });
  } catch (error) {
    console.error("Create slot error:", error);

    return res.status(500).json({
      message: "Failed to create interview slot",
    });
  }
};

const getSlots = async (req, res) => {
  try {
    const slots = await InterviewSlot.find({
      interviewer: req.user.id,
    }).sort({ startTime: 1 });

    return res.status(200).json({
      message: "Interview slots fetched successfully",
      slots,
    });
  } catch (error) {
    console.error("Get slots error:", error);

    return res.status(500).json({
      message: "Failed to fetch interview slots",
    });
  }
};

const deleteSlot = async (req, res) => {
  try {
    const { slotId } = req.params;

    // Find the slot
    const slot = await InterviewSlot.findOne({
      _id: slotId,
      interviewer: req.user.id,
    });

    // Slot doesn't exist or doesn't belong to this interviewer
    if (!slot) {
      return res.status(404).json({
        message: "Slot not found",
      });
    }

    // Don't allow deletion of an already booked slot
    if (slot.status === "Booked") {
      return res.status(400).json({
        message: "Booked slots cannot be deleted",
      });
    }

    await InterviewSlot.deleteOne({
      _id: slotId,
    });

    return res.status(200).json({
      message: "Interview slot deleted successfully",
    });
  } catch (error) {
    console.error("Delete slot error:", error);

    return res.status(500).json({
      message: "Failed to delete interview slot",
    });
  }
};

const getAvailableSlotsByInterviewer = async (req, res) => {
  try {
    const { interviewerId } = req.params;

    if (!mongoose.isValidObjectId(interviewerId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid interviewer ID",
      });
    }

    const interviewer = await User.findOne({
      _id: interviewerId,
      role: "interviewer",
    })
      .select("_id")
      .lean();

    if (!interviewer) {
      return res.status(404).json({
        success: false,
        message: "Interviewer not found",
      });
    }

    const slots = await InterviewSlot.find({
      interviewer: interviewerId,
      status: "Available",
      startTime: { $gt: new Date() },
    })
      .sort({ startTime: 1 })
      .lean();

    return res.status(200).json({
      success: true,
      message: "Available interview slots fetched successfully",
      slots,
    });
  } catch (error) {
    console.error("Get available slots error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch available interview slots",
    });
  }
};

module.exports = {
  createSlot,
  getSlots,
  deleteSlot,
  getAvailableSlotsByInterviewer,
};
