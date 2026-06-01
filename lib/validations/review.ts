import { z } from "zod";

export const reviewSchema = z.object({
  stayId: z.string(),
  bookingRequestId: z.string(),
  rating: z.number().min(1).max(5),
  title: z.string().optional(),
  comment: z.string().min(10, "Review must be at least 10 characters long"),
});
