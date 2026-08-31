const { z } = require("zod");

const profileSchema = z.object({
  fullName: z.string().optional(),
  profile: z
    .object({
      avatar: z.string().url().optional(),
      phone: z
        .string()
        .regex(/^[6-9]\d{9}$/, "Invalid phone number")
        .optional(),
      bio: z.string().max(300).optional(),
    })
    .strict()
    .optional(),

  candidateProfile: z
    .object({
      college: z.string().optional(),
      degree: z.string().optional(),
      rating: z.number().min(0).max(5).optional(),
      courseDuration: z.number().min(0).optional(),
      graduationYear: z.string().optional(),
      skills: z.array(z.string()).optional(),
      githubUrl: z.string().url().optional(),
      linkedinUrl: z.string().url().optional(),
      portfolioUrl: z.string().url().optional(),
      resumeUrl: z.string().url().optional(),
    })
    .strict()
    .optional(),

  interviewerProfile: z
    .object({
      company: z.string().optional(),
      designation: z.string().optional(),
      yearsOfExperience: z.number().min(0).optional(),
      rating: z.number().min(0).max(5).optional(),
      expertise: z.array(z.string()).optional(),
      githubUrl: z.string().url().optional(),
      linkedinUrl: z.string().url().optional(),
      portfolioUrl: z.string().url().optional(),
    })
    .strict()
    .optional(),
});

module.exports = {
  profileSchema,
};
