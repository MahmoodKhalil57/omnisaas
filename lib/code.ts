import { registry } from "saastemlycrm-design-system/contracts";
import * as backend_collections_catalogs from "../custom-ts-backend/collections/catalogs.ts";
import * as backend_collections_editors from "../custom-ts-backend/collections/editors.ts";
import * as backend_collections_git from "../custom-ts-backend/collections/git.ts";
import * as backend_collections_projects from "../custom-ts-backend/collections/projects.ts";
import * as backend_collections_users from "../custom-ts-backend/collections/users.ts";
import * as backend_endpoints_git from "../custom-ts-backend/endpoints/git.ts";
import * as backend_endpoints_scan from "../custom-ts-backend/endpoints/scan.ts";
import * as frontend_actions_projects from "../custom-ts-frontend/actions/projects.ts";
import * as frontend_endpoints_home from "../custom-ts-frontend/endpoints/home.ts";
import * as frontend_lenses from "../custom-ts-frontend/lenses.ts";
import * as frontend_texts from "../custom-ts-frontend/texts.ts";
import * as frontend_widgets_connections from "../custom-ts-frontend/widgets/connections.ts";
import * as lib_branding from "./branding.ts";
import * as lib_collections from "./collections.ts";
import * as lib_ds from "./ds.ts";
import * as lib_i18n from "./i18n.ts";
import * as lib_l10n from "./l10n.ts";
import * as lib_links from "./links.ts";
import * as lib_looks from "./looks.ts";
import * as lib_pages from "./pages.ts";
import * as lib_seed from "./seed.ts";
import * as transformers_catalogs from "../transformers/catalogs.ts";
import * as transformers_files from "../transformers/files.ts";
import * as transformers_views_home from "../transformers/views/home.ts";

export const code = registry({
  "backend.collections.catalogs": backend_collections_catalogs,
  "backend.collections.editors": backend_collections_editors,
  "backend.collections.git": backend_collections_git,
  "backend.collections.projects": backend_collections_projects,
  "backend.collections.users": backend_collections_users,
  "backend.endpoints.git": backend_endpoints_git,
  "backend.endpoints.scan": backend_endpoints_scan,
  "frontend.actions.projects": frontend_actions_projects,
  "frontend.endpoints.home": frontend_endpoints_home,
  "frontend.lenses": frontend_lenses,
  "frontend.texts": frontend_texts,
  "frontend.widgets.connections": frontend_widgets_connections,
  "lib.branding": lib_branding,
  "lib.collections": lib_collections,
  "lib.ds": lib_ds,
  "lib.i18n": lib_i18n,
  "lib.l10n": lib_l10n,
  "lib.links": lib_links,
  "lib.looks": lib_looks,
  "lib.pages": lib_pages,
  "lib.seed": lib_seed,
  "transformers.catalogs": transformers_catalogs,
  "transformers.files": transformers_files,
  "transformers.views.home": transformers_views_home,
});

export type Code = typeof code;
