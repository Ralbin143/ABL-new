/**
 * Form schemas for newly touched admin screens (Phase 8).
 * Existing Formik/Yup screens remain unchanged.
 */
import { z } from "zod";

export const flightNumberSchema = z.object({
  flightNumber: z
    .string()
    .trim()
    .min(2, "Enter a flight number")
    .max(10)
    .regex(/^[A-Za-z0-9]+$/, "Letters and numbers only"),
});

export const adminLoginSchema = z.object({
  userId: z.string().min(1, "User ID required"),
  password: z.string().min(1, "Password required"),
});
