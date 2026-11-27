import { z } from "zod";

export const siteFileRow = z.object({
  id: z.string().min(1),
  filename: z.string().min(1),
  mimeType: z.string().min(1),
  filesize: z.number().int().min(0),
  path: z.string().startsWith("public/"),
  project: z.string().min(1),
  liveUrl: z.string().startsWith("https://"),
});
export type SiteFileRow = z.infer<typeof siteFileRow>;
