import { say } from "saastemlycrm-design-system/payload";
import { z } from "zod";

export const repo = z
  .string()
  .trim()
  .regex(
    /^[\w.-]+\/[\w.-]+$/,
    say({
      en: "Write the repository as owner/name, for example MahmoodKhalil57/goldensea.",
      ar: "اكتب المستودع بالشكل owner/name، مثل MahmoodKhalil57/goldensea.",
    }),
  );

export const siteUrl = z
  .string()
  .trim()
  .regex(
    /^https:\/\/\S+\/$/,
    say({
      en: "Write the full site address, starting with https:// and ending with /.",
      ar: "اكتب عنوان الموقع كاملًا، يبدأ بـ https:// وينتهي بـ /.",
    }),
  );

export const project = z.object({ id: z.string(), siteUrl: z.string() });
export type ProjectRef = z.infer<typeof project>;
