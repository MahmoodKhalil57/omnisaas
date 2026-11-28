import { z } from "zod";

export const area = z.enum(["staged", "unstaged", "untracked"]);

export const gitState = z.object({
  branch: z.string().nullish(),
  upstream: z.string().nullish(),
  ahead: z.number().int().min(0),
  behind: z.number().int().min(0),
  head: z.object({ sha: z.string(), subject: z.string() }).nullish(),
  changes: z.array(z.object({ path: z.string().min(1), area, status: z.string() })),
  stashes: z.array(z.object({ index: z.number().int().min(0), message: z.string() })),
  branches: z.array(
    z.object({ name: z.string().min(1), current: z.boolean(), remote: z.boolean(), upstream: z.string().nullish() }),
  ),
});
export type GitState = z.infer<typeof gitState>;

export const toolResult = z.object({ ok: z.boolean(), output: z.string() });
export type ToolResult = z.infer<typeof toolResult>;

export const appState = z.preprocess(
  (answer) => answer ?? { installed: false, running: false },
  z.object({ installed: z.boolean(), running: z.boolean() }),
);

export const runningScripts = z.preprocess((answer) => answer ?? [], z.array(z.string()));

export const texts = z.preprocess((answer) => answer ?? [], z.array(z.object({ path: z.string(), text: z.string() })));

export const gateLine = z.string().transform((line) => {
  const hit = /^(untested move|not signed off|changed since sign-off): (.+)$/.exec(line.trim());
  return hit ? { kind: hit[1]!, item: hit[2]! } : null;
});

export const version = z
  .string()
  .trim()
  .regex(/^\d+\.\d+\.\d+$/);

export const editable = z
  .string()
  .regex(
    /^(?:(?:messages|payloadcms-config-backend|payloadcms-config-frontend|business-sm|test-sm|tour-sm)\/[\w./-]+\.json|sign-off\.json)$/,
  )
  .refine((p) => !p.split("/").includes(".."));
