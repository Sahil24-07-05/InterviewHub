const { z } = require("zod");
const mongoose = require("mongoose");

const createBookingSchema = z
  .object({
    slotId: z
      .string({ error: "Slot ID is required" })
      .trim()
      .min(1, "Slot ID is required")
      .refine((val) => mongoose.isValidObjectId(val), {
        message: "Invalid slot ID",
      }),
    targetRole: z
      .string({ error: "Target role must be a string" })
      .trim()
      .max(100, "Target role must be at most 100 characters")
      .optional(),
    notes: z
      .string({ error: "Notes must be a string" })
      .trim()
      .max(500, "Notes must be at most 500 characters")
      .optional(),
  })
  .strict();

const acceptBookingSchema = z
  .object({
    meetingLink: z
      .string({ error: "Meeting link must be a string" })
      .trim()
      .refine((val) => val === "" || z.string().url().safeParse(val).success, {
        message: "Invalid meeting link URL",
      })
      .optional(),
  })
  .strict()
  .optional();

module.exports = {
  createBookingSchema,
  acceptBookingSchema,
};
