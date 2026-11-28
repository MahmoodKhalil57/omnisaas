import type { BackendConfig } from "saastemlycrm-design-system/contracts";
import type { Code } from "../lib/code.ts";
import type { FrontendCode } from "../lib/code-frontend.ts";
import { withLooks } from "../lib/looks.ts";
import { GherkinTests, GherkinTours, I18nMessages } from "./collections/catalogs.ts";
import { LOOKS } from "./collections/looks.ts";
import { Projects, SiteFiles } from "./collections/projects.ts";
import { Users } from "./collections/users.ts";
import { endpoints } from "./endpoints/index.ts";
import { globals } from "./globals/index.ts";
import { shellCollections, shellGlobals } from "./shell.ts";

export const collections = withLooks([Projects, SiteFiles, I18nMessages, GherkinTests, GherkinTours, Users], LOOKS);

const config: BackendConfig<Code, FrontendCode> = {
  localization: {
    locales: [
      { code: "en", label: "English" },
      { code: "ar", label: "العربية", rtl: true },
    ],
    defaultLocale: "en",
    fallback: true,
  },
  admin: { user: "users" },
  collections,
  globals,
  endpoints,
  builtIn: { collections: shellCollections, globals: shellGlobals },
};

export default config;
