import { z } from "zod";

const count = z.number().int().min(0);

export const home = z.object({
  projects: count,
  files: count,
  messages: count,
  tests: count,
  tours: count,
  folder: z.string(),
});
export type Home = z.infer<typeof home>;
