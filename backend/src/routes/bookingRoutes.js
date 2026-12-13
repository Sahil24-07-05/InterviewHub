const express = require("express");

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");
const validate = require("../middleware/validationMiddleware");
const {
  createBookingSchema,
  acceptBookingSchema,
} = require("../validators/bookingValidator");
const {
  createBooking,
  getMyBookings,
  getBookingRequests,
  acceptBooking,
  rejectBooking,
} = require("../controllers/bookingController");

const router = express.Router();

router.post(
  "/",
  authMiddleware,
  roleMiddleware("candidate"),
  validate(createBookingSchema),
  createBooking,
);
router.get("/my", authMiddleware, roleMiddleware("candidate"), getMyBookings);
router.get(
  "/requests",
  authMiddleware,
  roleMiddleware("interviewer"),
  getBookingRequests,
);
router.patch(
  "/:bookingId/accept",
  authMiddleware,
  roleMiddleware("interviewer"),
  validate(acceptBookingSchema),
  acceptBooking,
);
router.patch(
  "/:bookingId/reject",
  authMiddleware,
  roleMiddleware("interviewer"),
  rejectBooking,
);

module.exports = router;
