import { z } from "zod";

export const commissionOverrideSchema = z.object({
  commissionRate: z.number().min(0).max(1),
  creatorFee: z.number().min(0).optional(),
  referralReward: z.number().min(0).optional(),
  notes: z.string().max(500).optional(),
});

export type CommissionOverrideInput = z.infer<typeof commissionOverrideSchema>;
