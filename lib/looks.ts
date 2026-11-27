import type { CollectionSettings } from "saastemlycrm-design-system/contracts";

export type Look = NonNullable<CollectionSettings["list"]>;

export function withLooks<C extends { slug: string; custom?: unknown }>(
  collections: C[],
  looks: Record<string, Look>,
): C[] {
  return collections.map((c) => {
    const look = looks[c.slug];
    if (!look) return c;
    const own = (c.custom ?? {}) as CollectionSettings;
    return { ...c, custom: { ...own, list: { ...look, ...own.list } } };
  });
}
