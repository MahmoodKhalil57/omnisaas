import { registry } from "saastemlycrm-design-system/contracts";
import * as backend_collections_catalogs from "../custom-ts-backend/collections/catalogs.ts";
import * as backend_collections_projects from "../custom-ts-backend/collections/projects.ts";
import * as backend_collections_users from "../custom-ts-backend/collections/users.ts";
import * as backend_endpoints_scan from "../custom-ts-backend/endpoints/scan.ts";
import * as frontend_endpoints_home from "../custom-ts-frontend/endpoints/home.ts";
import * as lib_collections from "./collections.ts";
import * as lib_i18n from "./i18n.ts";
import * as lib_l10n from "./l10n.ts";
import * as lib_looks from "./looks.ts";
import * as lib_pages from "./pages.ts";
import * as lib_seed from "./seed.ts";

export const code = registry({
  "backend.collections.catalogs": backend_collections_catalogs,
  "backend.collections.projects": backend_collections_projects,
  "backend.collections.users": backend_collections_users,
  "backend.endpoints.scan": backend_endpoints_scan,
  "frontend.endpoints.home": frontend_endpoints_home,
  "lib.collections": lib_collections,
  "lib.i18n": lib_i18n,
  "lib.l10n": lib_l10n,
  "lib.looks": lib_looks,
  "lib.pages": lib_pages,
  "lib.seed": lib_seed,
});

export type Code = typeof code;
