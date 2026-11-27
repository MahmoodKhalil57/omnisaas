import type { CollectionConfig, GlobalConfig } from "payload";
import { collectionPage, documentPage, globalPage, type PageView } from "saastemlycrm-design-system/contracts";

export function pages(collections: CollectionConfig[], globals: GlobalConfig[]): Record<string, PageView> {
  const lists = collections.filter((c) => c.admin?.hidden !== true);
  return Object.fromEntries([
    ...lists.map((c) => [`list:${c.slug}`, collectionPage(c.slug, {})]),
    ...collections.map((c) => [`doc:${c.slug}`, documentPage(c.slug)]),
    ...globals.map((g) => [`global:${g.slug}`, globalPage(g.slug)]),
  ]);
}
