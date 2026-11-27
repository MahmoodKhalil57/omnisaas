import { registry } from "saastemlycrm-design-system/contracts";
import * as collections_catalogs from "../custom-ts/collections/catalogs.ts";
import * as collections_projects from "../custom-ts/collections/projects.ts";
import * as collections_users from "../custom-ts/collections/users.ts";
import * as endpoints_home from "../custom-ts/endpoints/home.ts";
import * as endpoints_scan from "../custom-ts/endpoints/scan.ts";
import * as lib_collections from "./collections.ts";
import * as lib_i18n from "./i18n.ts";
import * as lib_looks from "./looks.ts";
import * as lib_pages from "./pages.ts";
import * as lib_seed from "./seed.ts";

export const code = registry({
  "collections.catalogs": collections_catalogs,
  "collections.projects": collections_projects,
  "collections.users": collections_users,
  "endpoints.home": endpoints_home,
  "endpoints.scan": endpoints_scan,
  "lib.collections": lib_collections,
  "lib.i18n": lib_i18n,
  "lib.looks": lib_looks,
  "lib.pages": lib_pages,
  "lib.seed": lib_seed,
});

export type Code = typeof code;
