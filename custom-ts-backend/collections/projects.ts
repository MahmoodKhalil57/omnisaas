import type { CollectionConfig } from "payload";
import { field, transform } from "saastemlycrm-design-system/payload";
import * as validators from "../../validators/projects.ts";
import type { At } from "saastemlycrm-design-system/contracts";

export type Row = Record<string, unknown>;

export const projectsRepoValidate: At<
  CollectionConfig,
  ["fields", number, { type: "row" }, "fields", number, { type: "text" }, "validate"]
> = field(validators.repo);

export const projectsRepoBeforeValidate: At<
  CollectionConfig,
  ["fields", number, { type: "row" }, "fields", number, { type: "text" }, "hooks", "beforeValidate", number]
> = transform(validators.repo);

export const projectsSiteUrlValidate: At<CollectionConfig, ["fields", number, { type: "text" }, "validate"]> = field(
  validators.siteUrl,
);

export const projectsSiteUrlBeforeValidate: At<
  CollectionConfig,
  ["fields", number, { type: "text" }, "hooks", "beforeValidate", number]
> = transform(validators.siteUrl);

export const siteFilesAccessCreate: At<CollectionConfig, ["access", "create"]> = () => false;

export const siteFilesAccessUpdate: At<CollectionConfig, ["access", "update"]> = () => false;

export const siteFilesAccessDelete: At<CollectionConfig, ["access", "delete"]> = () => false;

export const siteFilesAfterRead: At<CollectionConfig, ["hooks", "afterRead", number]> = ({ doc }: { doc: Row }) => {
  if (typeof doc.liveUrl === "string" && doc.liveUrl) doc.url = doc.liveUrl;
  return doc;
};
