import { z } from "zod";

export const bookingSchema = z.object({
  staySlug: z.string().min(1, "Stay selection is required"),
  checkIn: z.string().min(1, "Check-in date is required"),
  checkOut: z.string().min(1, "Check-out date is required"),
  guests: z.number().min(1, "At least 1 guest is required").max(20, "Maximum 20 guests"),
  firstName: z.string().min(2, "First name must be at least 2 characters"),
  lastName: z.string().min(2, "Last name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().min(5, "Please enter a valid phone number"),
  specialRequests: z.string().optional(),
});

export type BookingFormData = z.infer<typeof bookingSchema>;
