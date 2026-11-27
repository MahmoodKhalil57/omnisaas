import type { CollectionConfig } from "payload";
import type { CollectionSettings } from "saastemlycrm-design-system/contracts";

type Look = NonNullable<CollectionSettings["list"]>;

const LOOKS: Record<string, Look> = {
  projects: { eyebrow: "repo", cardFields: ["siteUrl", "branch", "lastChangedAt"] },
  "site-files": { calendar: "changedAt", eyebrow: "project", cardFields: ["liveUrl", "changedAt"] },
  changes: { calendar: "createdAt", eyebrow: "project", cardFields: ["note", "madeBy", "createdAt"] },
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
