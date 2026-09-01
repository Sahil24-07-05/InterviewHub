const User = require("../models/User");

const getMyProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    return res.status(200).json({
      success: true,
      user,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

const updateMyProfile = async (req, res) => {
  try {
    // Find logged-in user
    const user = await User.findById(req.user.id);

    // Check if user exists
    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    // Get data from request body
    const { fullName, profile, candidateProfile, interviewerProfile } =
      req.body;
    if (fullName) {
      user.fullName = fullName;
    }
    // Update common profile
    if (profile) {
      user.profile = {
        ...user.profile,
        ...profile,
      };
    }

    // Update candidate profile
    if (candidateProfile) {
      user.candidateProfile = {
        ...user.candidateProfile,
        ...candidateProfile,
      };
    }

    // Update interviewer profile
    if (interviewerProfile) {
      user.interviewerProfile = {
        ...user.interviewerProfile,
        ...interviewerProfile,
      };
    }

    // Save changes
    await user.save();

    // Fetch updated user without password
    const updatedUser = await User.findById(req.user.id).select("-password");

    // Success response
    return res.status(200).json({
      success: true,
      message: "Profile updated successfully",
      user: updatedUser,
    });
  } catch (error) {
    console.error("Update Profile Error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

const getInterviewers = async (req, res) => {
  try {
    const interviewers = await User.find({ role: "interviewer" })
      .select(
        "fullName profile.avatar profile.bio interviewerProfile.company interviewerProfile.designation interviewerProfile.yearsOfExperience interviewerProfile.rating interviewerProfile.expertise interviewerProfile.githubUrl interviewerProfile.linkedinUrl interviewerProfile.portfolioUrl",
      )
      .lean();

    return res.status(200).json({
      success: true,
      interviewers,
    });
  } catch (error) {
    console.error("Get Interviewers Error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

const getInterviewerById = async (req, res) => {
  try {
    const interviewer = await User.findOne({
      _id: req.params.id,
      role: "interviewer",
    })
      .select("fullName profile interviewerProfile")
      .lean();

    if (!interviewer) {
      return res.status(404).json({
        success: false,
        message: "Interviewer not found",
      });
    }

    return res.status(200).json({
      success: true,
      interviewer,
    });
  } catch (error) {
    console.error("Get Interviewer Error:", error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

module.exports = {
  getMyProfile,
  updateMyProfile,
  getInterviewers,
  getInterviewerById,
};
