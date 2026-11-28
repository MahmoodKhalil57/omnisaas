import { registry } from "saastemlycrm-design-system/contracts";
import * as frontend_endpoints_home from "../custom-ts-frontend/endpoints/home.ts";
import * as lib_collections from "./collections.ts";
import * as lib_i18n from "./i18n.ts";
import * as lib_l10n from "./l10n.ts";
import * as lib_looks from "./looks.ts";
import * as lib_pages from "./pages.ts";
import * as lib_seed from "./seed.ts";

export const code = registry({
  "frontend.endpoints.home": frontend_endpoints_home,
  "lib.collections": lib_collections,
  "lib.i18n": lib_i18n,
  "lib.l10n": lib_l10n,
  "lib.looks": lib_looks,
  "lib.pages": lib_pages,
  "lib.seed": lib_seed,
});

export type FrontendCode = typeof code;
