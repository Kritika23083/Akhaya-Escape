import { z } from "zod";

export const hostSchema = z.object({
  firstName: z.string().min(2, "First name must be at least 2 characters"),
  lastName: z.string().min(2, "Last name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().min(5, "Please enter a valid phone number"),
  propertyLocation: z.string().min(2, "Property location is required"),
  propertyType: z.string().min(1, "Please select a property type"),
  propertyLink: z.string().url("Please enter a valid URL").optional().or(z.literal("")),
  message: z.string().optional(),
});

export type HostFormData = z.infer<typeof hostSchema>;
