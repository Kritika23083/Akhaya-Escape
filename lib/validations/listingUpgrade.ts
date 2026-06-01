import { z } from "zod";

export const listingUpgradeSchema = z.object({
  stayId: z.string().min(1),
  upgradeType: z.enum(["HOMEPAGE_BOOST", "COLLECTION_HIGHLIGHT"]),
  amountPaid: z.number().min(0),
  paymentId: z.string().optional(),
});

export type ListingUpgradeInput = z.infer<typeof listingUpgradeSchema>;
