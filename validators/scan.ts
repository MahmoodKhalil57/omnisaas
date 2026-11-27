import { z } from "zod";

export const text = z.object({ path: z.string(), text: z.string() });
export type Text = z.infer<typeof text>;

export const localProject = z.object({
  folder: z.string(),
  name: z.string(),
  remote: z.string().nullish(),
  branch: z.string().nullish(),
  files: z.array(z.object({ path: z.string(), size: z.number().int().min(0) })),
  texts: z.array(text).default([]),
});
export type LocalProject = z.input<typeof localProject>;

export const localProjects = z.preprocess((answer) => answer ?? [], z.array(localProject));
