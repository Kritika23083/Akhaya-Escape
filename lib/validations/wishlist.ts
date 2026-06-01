import { z } from "zod";

export const wishlistSchema = z.object({
  stayId: z.string(),
});
