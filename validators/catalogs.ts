import { z } from "zod";

export const messageRow = z.object({
  id: z.string().min(1),
  project: z.string().min(1),
  catalog: z.string().startsWith("messages"),
  key: z.string().min(1),
  en: z.string(),
  ar: z.string(),
});
export type MessageRow = z.infer<typeof messageRow>;

export const featureRow = z.object({
  id: z.string().min(1),
  project: z.string().min(1),
  path: z.string().regex(/\.(feature|json)$/),
  feature: z.string().min(1),
  scenarios: z.number().int().min(0),
  text: z.string(),
});
export type FeatureRow = z.infer<typeof featureRow>;

export const catalogFile = z.record(z.string(), z.unknown());
