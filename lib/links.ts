import { links } from "saastemlycrm-design-system/contracts";

export const COLLECTIONS = [
  "projects",
  "site-files",
  "i18n-messages",
  "gherkin-tests",
  "gherkin-tours",
  "users",
  "changes",
  "branches",
  "stashes",
  "readiness",
  "config-files",
  "notifications",
  "bookmarks",
  "guide-topics",
  "tours",
] as const;

export const GLOBALS = ["workspace", "branding"] as const;

export const VIEWS = ["/"] as const;

export type CollectionSlug = (typeof COLLECTIONS)[number];
export type GlobalSlug = (typeof GLOBALS)[number];
export type ViewPath = (typeof VIEWS)[number];

export const { doc, list, create, global, view } = links<CollectionSlug, GlobalSlug, ViewPath>();
