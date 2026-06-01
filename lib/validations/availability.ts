import { z } from "zod";

export const availabilitySchema = z.object({
  stayId: z.string(),
  date: z.string().datetime(),
  status: z.enum(["AVAILABLE", "BLOCKED", "BOOKED", "HOLD"]),
});
