import { z } from "zod";

export const cancellationSchema = z.object({
  reason: z.string().min(5, "Reason must be at least 5 characters long").max(1000),
});

export type CancellationInput = z.infer<typeof cancellationSchema>;
