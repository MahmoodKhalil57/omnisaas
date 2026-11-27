import { t } from "../payloadcms-config/i18n/index.ts";
import { say } from "saastemlycrm-design-system/payload";
import { z } from "zod";

export const repo = z
  .string()
  .trim()
  .regex(/^[\w.-]+\/[\w.-]+$/, say(t("validators_projects_repo")));

export const siteUrl = z
  .string()
  .trim()
  .regex(/^https:\/\/\S+\/$/, say(t("validators_projects_site_url")));

export const project = z.object({ id: z.string(), siteUrl: z.string() });
export type ProjectRef = z.infer<typeof project>;
