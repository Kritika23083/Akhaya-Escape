import { z } from "zod";

export const payoutBatchSchema = z.object({
  notes: z.string().optional(),
  status: z.enum(["DRAFT", "REVIEWING", "APPROVED", "PAID"]).default("DRAFT"),
});

export const payoutItemSchema = z.object({
  hostId: z.string().min(1),
  amount: z.number().min(0.01, "Amount must be positive"),
  bookingId: z.string().optional(),
  notes: z.string().optional(),
});

export type PayoutBatchInput = z.infer<typeof payoutBatchSchema>;
export type PayoutItemInput = z.infer<typeof payoutItemSchema>;
