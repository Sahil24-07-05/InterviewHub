const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema(
  {
    candidate: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    interviewer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    slot: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "InterviewSlot",
      required: true,
    },

    targetRole: {
      type: String,
      trim: true,
      maxlength: 100,
      default: "",
    },

    notes: {
      type: String,
      trim: true,
      maxlength: 500,
      default: "",
    },

    status: {
      type: String,
      enum: ["Pending", "Accepted", "Rejected"],
      default: "Pending",
    },

    meetingLink: {
      type: String,
      trim: true,
      default: "",
    },
  },
  {
    timestamps: true,
  },
);

bookingSchema.index({ interviewer: 1, status: 1, createdAt: -1 });
bookingSchema.index({ candidate: 1, createdAt: -1 });

// Prevent duplicate active (Pending/Accepted) bookings by the same candidate for the same slot
bookingSchema.index(
  { candidate: 1, slot: 1 },
  {
    unique: true,
    partialFilterExpression: {
      status: { $in: ["Pending", "Accepted"] },
    },
  },
);

module.exports = mongoose.model("Booking", bookingSchema);
