import type { CollectionConfig } from "payload";
import type { CollectionSettings } from "saastemlycrm-design-system/contracts";

type Look = NonNullable<CollectionSettings["list"]>;

const LOOKS: Record<string, Look> = {
  projects: { eyebrow: "repo", cardFields: ["siteUrl", "branch", "lastChangedAt"] },
  "site-files": { calendar: "changedAt", eyebrow: "project", cardFields: ["liveUrl", "changedAt"] },
  "i18n-messages": { eyebrow: "catalog", cardFields: ["en", "ar"] },
  "gherkin-tests": { eyebrow: "project", figure: "scenarios", cardFields: ["path"] },
  "gherkin-tours": { eyebrow: "project", figure: "scenarios", cardFields: ["path"] },
  users: { eyebrow: "role", cardFields: ["email", "language"] },
};

export function withLooks(collections: CollectionConfig[]): CollectionConfig[] {
  return collections.map((c) => {
    const look = LOOKS[c.slug];
    if (!look) return c;
    const own = (c.custom ?? {}) as CollectionSettings;
    return { ...c, custom: { ...own, list: { ...look, ...own.list } } };
  });
}
