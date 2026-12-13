const mongoose = require("mongoose");
const Booking = require("../models/booking");
const InterviewSlot = require("../models/interviewSlot");

const INTERVIEWER_PUBLIC_FIELDS =
  "fullName profile.avatar profile.bio interviewerProfile.company interviewerProfile.designation interviewerProfile.yearsOfExperience interviewerProfile.rating interviewerProfile.expertise";

const CANDIDATE_PUBLIC_FIELDS =
  "fullName profile.avatar profile.bio candidateProfile.college candidateProfile.degree candidateProfile.graduationYear candidateProfile.rating candidateProfile.skills candidateProfile.resumeUrl candidateProfile.githubUrl candidateProfile.linkedinUrl candidateProfile.portfolioUrl";

const ALLOWED_BOOKING_STATUSES = ["Pending", "Accepted", "Rejected"];

const createBooking = async (req, res) => {
  try {
    const { slotId, targetRole = "", notes = "" } = req.body;

    const slot = await InterviewSlot.findById(slotId);

    if (!slot) {
      return res.status(404).json({
        success: false,
        message: "Interview slot not found",
      });
    }

    if (slot.interviewer.toString() === req.user.id) {
      return res.status(400).json({
        success: false,
        message: "You cannot book your own interview slot",
      });
    }

    if (slot.status !== "Available") {
      return res.status(400).json({
        success: false,
        message: "This slot is no longer available",
      });
    }

    if (slot.startTime <= new Date()) {
      return res.status(400).json({
        success: false,
        message: "Cannot book a past interview slot",
      });
    }

    const existingBooking = await Booking.findOne({
      candidate: req.user.id,
      slot: slot._id,
      status: { $in: ["Pending", "Accepted"] },
    }).lean();

    if (existingBooking) {
      return res.status(409).json({
        success: false,
        message: "You have already requested or booked this slot",
      });
    }

    const booking = await Booking.create({
      candidate: req.user.id,
      interviewer: slot.interviewer,
      slot: slot._id,
      targetRole,
      notes,
      status: "Pending",
    });

    const populatedBooking = await Booking.findById(booking._id)
      .populate("interviewer", INTERVIEWER_PUBLIC_FIELDS)
      .populate("slot", "startTime endTime status")
      .lean();

    return res.status(201).json({
      success: true,
      message: "Interview booking request submitted successfully",
      booking: populatedBooking,
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        success: false,
        message: "You have already requested or booked this slot",
      });
    }

    console.error("Create booking error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to create interview booking",
    });
  }
};

const getMyBookings = async (req, res) => {
  try {
    const { status } = req.query;

    if (status && !ALLOWED_BOOKING_STATUSES.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid booking status filter",
      });
    }

    const query = { candidate: req.user.id };
    if (status) {
      query.status = status;
    }

    const bookings = await Booking.find(query)
      .populate("interviewer", INTERVIEWER_PUBLIC_FIELDS)
      .populate("slot", "startTime endTime status")
      .sort({ createdAt: -1 })
      .lean();

    return res.status(200).json({
      success: true,
      message: "Bookings fetched successfully",
      bookings,
    });
  } catch (error) {
    console.error("Get my bookings error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch bookings",
    });
  }
};

const getBookingRequests = async (req, res) => {
  try {
    const status = req.query.status ?? "Pending";

    if (status !== "all" && !ALLOWED_BOOKING_STATUSES.includes(status)) {
      return res.status(400).json({
        success: false,
        message: "Invalid booking status filter",
      });
    }

    const query = { interviewer: req.user.id };
    if (status !== "all") {
      query.status = status;
    }

    const requests = await Booking.find(query)
      .populate("candidate", CANDIDATE_PUBLIC_FIELDS)
      .populate("slot", "startTime endTime status")
      .sort({ createdAt: -1 })
      .lean();

    return res.status(200).json({
      success: true,
      message: "Booking requests fetched successfully",
      requests,
    });
  } catch (error) {
    console.error("Get booking requests error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to fetch booking requests",
    });
  }
};

const acceptBooking = async (req, res) => {
  try {
    const { bookingId } = req.params;
    const { meetingLink = "" } = req.body || {};

    if (!mongoose.isValidObjectId(bookingId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid booking ID",
      });
    }

    const booking = await Booking.findOne({
      _id: bookingId,
      interviewer: req.user.id,
    });

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking request not found",
      });
    }

    if (booking.status !== "Pending") {
      return res.status(400).json({
        success: false,
        message: "Only pending booking requests can be accepted",
      });
    }

    // Atomically mark the slot as Booked only if it is currently Available
    const updatedSlot = await InterviewSlot.findOneAndUpdate(
      {
        _id: booking.slot,
        interviewer: req.user.id,
        status: "Available",
      },
      { $set: { status: "Booked" } },
      { new: true },
    );

    if (!updatedSlot) {
      return res.status(409).json({
        success: false,
        message: "This slot is no longer available",
      });
    }

    booking.status = "Accepted";
    if (meetingLink) {
      booking.meetingLink = meetingLink;
    }
    await booking.save();

    // Auto-reject any other pending requests for the same slot
    await Booking.updateMany(
      {
        _id: { $ne: booking._id },
        slot: booking.slot,
        status: "Pending",
      },
      { $set: { status: "Rejected" } },
    );

    const populatedBooking = await Booking.findById(booking._id)
      .populate("candidate", CANDIDATE_PUBLIC_FIELDS)
      .populate("slot", "startTime endTime status")
      .lean();

    return res.status(200).json({
      success: true,
      message: "Booking request accepted",
      booking: populatedBooking,
    });
  } catch (error) {
    console.error("Accept booking error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to accept booking request",
    });
  }
};

const rejectBooking = async (req, res) => {
  try {
    const { bookingId } = req.params;

    if (!mongoose.isValidObjectId(bookingId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid booking ID",
      });
    }

    const booking = await Booking.findOne({
      _id: bookingId,
      interviewer: req.user.id,
    });

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: "Booking request not found",
      });
    }

    if (booking.status !== "Pending") {
      return res.status(400).json({
        success: false,
        message: "Only pending booking requests can be rejected",
      });
    }

    booking.status = "Rejected";
    await booking.save();

    const populatedBooking = await Booking.findById(booking._id)
      .populate("candidate", CANDIDATE_PUBLIC_FIELDS)
      .populate("slot", "startTime endTime status")
      .lean();

    return res.status(200).json({
      success: true,
      message: "Booking request rejected",
      booking: populatedBooking,
    });
  } catch (error) {
    console.error("Reject booking error:", error);

    return res.status(500).json({
      success: false,
      message: "Failed to reject booking request",
    });
  }
};

module.exports = {
  createBooking,
  getMyBookings,
  getBookingRequests,
  acceptBooking,
  rejectBooking,
};
