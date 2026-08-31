const express = require("express");
const router = express.Router();
const {
  getMyProfile,
  updateMyProfile,
} = require("../controllers/profileController");
const authMiddleware = require("../middleware/authMiddleware");
const validate = require("../middleware/validationMiddleware");
const { profileSchema } = require("../validators/profileValidator");

router.get("/me", authMiddleware, getMyProfile);
router.put("/me", authMiddleware, validate(profileSchema), updateMyProfile);

module.exports = router;
