import { z } from "zod";

export const partnershipLeadSchema = z.object({
  partnerName: z.string().min(2).max(100),
  contactPerson: z.string().min(2).max(100),
  email: z.string().email(),
  phone: z.string().min(10).max(15),
  partnershipType: z.enum(["CONCIERGE", "SPONSOR", "EXCLUSIVE_DEAL"]),
  status: z.enum(["NEW", "IN_DISCUSSIONS", "PROPOSAL_SENT", "ACTIVE", "INACTIVE"]).default("NEW"),
  notes: z.string().optional(),
});

export type PartnershipLeadInput = z.infer<typeof partnershipLeadSchema>;
