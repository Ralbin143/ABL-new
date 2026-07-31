/**
 * Form helpers for newly touched screens (Phase 8).
 * Existing Formik/Yup forms are left unchanged.
 *
 * Usage with react-hook-form + zod:
 *   const form = useForm({ resolver: zodResolver(flightNumberSchema) });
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

export const partnerLoginSchema = z.object({
  email: z.string().email("Valid email required"),
  password: z.string().min(1, "Password required"),
});

export const employeeCreateSchema = z.object({
  name: z.string().min(1, "Name required"),
  email: z.string().email("Valid email required"),
  phone: z.string().optional(),
});
