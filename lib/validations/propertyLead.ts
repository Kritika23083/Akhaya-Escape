import { z } from "zod";

export const propertyLeadSchema = z.object({
  propertyName: z.string().min(2).max(100),
  ownerName: z.string().min(2).max(100),
  email: z.string().email(),
  phone: z.string().min(10).max(15),
  location: z.string().min(2).max(100),
  propertyType: z.string().min(2).max(50),
  vibe: z.string().optional(),
  source: z.enum(["OUTREACH", "INBOUND", "REFERRAL"]),
  status: z.enum(["NEW", "CONTACTED", "VISITED", "CONTRACT_SENT", "SIGNED", "ARCHIVED"]).default("NEW"),
  score: z.number().int().min(0).max(100).default(0),
  notes: z.string().optional(),
});

export type PropertyLeadInput = z.infer<typeof propertyLeadSchema>;
