import { z } from "zod";

export const conciergeSchema = z.object({
  firstName: z.string().min(2, "First name must be at least 2 characters"),
  lastName: z.string().min(2, "Last name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().min(5, "Please enter a valid phone number"),
  serviceType: z.string().min(1, "Please select a service type"),
  details: z.string().min(10, "Please provide more details about your request (at least 10 characters)"),
});

export type ConciergeFormData = z.infer<typeof conciergeSchema>;
