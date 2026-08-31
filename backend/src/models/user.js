const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      lowercase: true,
    },

    password: {
      type: String,
      required: true,
    },

    role: {
      type: String,
      enum: ["candidate", "interviewer"],
      required: true,
    },
    profile: {
      avatar: {
        type: String,
        default: "",
        trim: true,
      },
      phone: {
        type: String,
        default: "",
        trim: true,
      },
      bio: {
        type: String,
        default: "",
        trim: true,
      },
    },
    candidateProfile: {
      college: {
        type: String,
        default: "",
        trim: true,
      },
      degree: {
        type: String,
        default: "",
        trim: true,
      },
      graduationYear: {
        type: String,
        default: "",
        trim: true,
      },
      rating: {
        type: Number,
        default: 0,
        min: 0,
        max: 5,
      },
      skills: {
        type: [
          {
            type: String,
            trim: true,
          },
        ],
        default: [],
      },
      courseDuration: {
        type: Number,
        default: 0,
        min: 0,
      },
      githubUrl: {
        type: String,
        default: "",
        trim: true,
      },
      linkedinUrl: {
        type: String,
        default: "",
        trim: true,
      },
      portfolioUrl: {
        type: String,
        default: "",
        trim: true,
      },
      resumeUrl: {
        type: String,
        default: "",
        trim: true,
      },
    },
    interviewerProfile: {
      company: {
        type: String,
        default: "",
        trim: true,
      },

      designation: {
        type: String,
        default: "",
        trim: true,
      },

      yearsOfExperience: {
        type: Number,
        default: 0,
        min: 0,
      },
      rating: {
        type: Number,
        default: 0,
        min: 0,
        max: 5,
      },

      expertise: {
        type: [
          {
            type: String,
            trim: true,
          },
        ],
        default: [],
      },

      githubUrl: {
        type: String,
        default: "",
        trim: true,
      },

      linkedinUrl: {
        type: String,
        default: "",
        trim: true,
      },

      portfolioUrl: {
        type: String,
        default: "",
        trim: true,
      },
    },
  },
  {
    timestamps: true,
  },
);

module.exports = mongoose.model("User", userSchema);
