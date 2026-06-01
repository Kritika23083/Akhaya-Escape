import { z } from "zod";

export const subscriptionPlanSchema = z.object({
  name: z.string().min(2).max(100),
  price: z.number().min(0),
  stayLimit: z.number().min(1),
  commissionRate: z.number().min(0).max(1),
  features: z.array(z.string()),
  isActive: z.boolean().default(true),
});

export type SubscriptionPlanInput = z.infer<typeof subscriptionPlanSchema>;
