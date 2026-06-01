import { z } from "zod";

export const qualityChecklistSchema = z.object({
  hasWifi: z.boolean().default(false),
  hasPowerBackup: z.boolean().default(false),
  hasCleanLinen: z.boolean().default(false),
  hasFirstAid: z.boolean().default(false),
  isNoiseFree: z.boolean().default(false),
  hasSecureLock: z.boolean().default(false),
});

export type QualityChecklistInput = z.infer<typeof qualityChecklistSchema>;
