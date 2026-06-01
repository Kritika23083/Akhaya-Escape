import { z } from "zod";

export const adminLoginSchema = z.object({
  email: z.string().email("Please enter a valid email address"),
  password: z.string().min(1, "Password is required"),
});

export type AdminLoginFormData = z.infer<typeof adminLoginSchema>;

export const updateStatusSchema = z.object({
  status: z.enum(["PENDING", "REVIEWING", "APPROVED", "COMPLETED", "REJECTED"]),
});
