import { z } from "zod";

export const disputeCreateSchema = z.object({
  bookingId: z.string().min(1),
  reason: z.string().min(5, "Reason must be at least 5 characters long").max(100),
  details: z.string().min(10, "Details must be at least 10 characters long").max(2000),
});

export const disputeResolveSchema = z.object({
  status: z.enum(["OPEN", "UNDER_REVIEW", "RESOLVED", "CLOSED"]),
  resolutionNotes: z.string().min(5, "Resolution notes must be at least 5 characters").max(2000),
});

export type DisputeCreateInput = z.infer<typeof disputeCreateSchema>;
export type DisputeResolveInput = z.infer<typeof disputeResolveSchema>;
