import { z } from "zod";

export const refundSchema = z.object({
  amount: z.number().min(0),
  status: z.enum(["PENDING", "PROCESSING", "PROCESSED", "FAILED"]),
  paymentId: z.string().optional(),
});

export type RefundInput = z.infer<typeof refundSchema>;
