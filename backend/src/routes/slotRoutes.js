const express = require("express");

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");
const {
  createSlot,
  getSlots,
  deleteSlot,
  getAvailableSlotsByInterviewer,
} = require("../controllers/slotController");

const router = express.Router();

router.post("/", authMiddleware, roleMiddleware("interviewer"), createSlot);
router.get("/", authMiddleware, roleMiddleware("interviewer"), getSlots);
router.get(
  "/interviewer/:interviewerId",
  authMiddleware,
  getAvailableSlotsByInterviewer,
);
router.delete(
  "/:slotId",
  authMiddleware,
  roleMiddleware("interviewer"),
  deleteSlot,
);

module.exports = router;
