import branding from "../base-seed/globals/branding.json";
import { wordsOf } from "../lib/i18n.ts";
import type { FrontendConfig } from "saastemlycrm-design-system/contracts";
import type { FrontendCode } from "../lib/code-frontend.ts";
import { t } from "../lib/i18n.ts";
import { words } from "../lib/collections.ts";
import { pages } from "../lib/pages.ts";
import { collections } from "../payloadcms-config-backend/config.ts";
import { TODAY } from "../payloadcms-config-backend/collections/shared.ts";
import { globals } from "../payloadcms-config-backend/globals/index.ts";
import { shellCollections, shellGlobals } from "../payloadcms-config-backend/shell.ts";
import { endpoints } from "./endpoints/index.ts";
import { homePage } from "./pages/home.ts";

const SETUP = words(t("config_setup"));

const config: FrontendConfig<FrontendCode> = {
  admin: {
    custom: {
      today: TODAY.toISOString(),
      nav: {
        groups: [
          {
            label: words(t("config_custom_nav_groups_0_label")),
            icon: "globe",
            section: words(t("config_custom_nav_groups_0_section")),
          },
          { label: words(t("config_custom_nav_groups_1_label")), icon: "user", section: SETUP },
          { label: words(t("config_custom_nav_groups_2_label")), icon: "settings", section: SETUP },
        ],
      },
      aside: [],
      search: {
        synonyms: [
          wordsOf("search_synonyms_1"),
          wordsOf("search_synonyms_2"),
          wordsOf("search_synonyms_3"),
          wordsOf("search_synonyms_4"),
          wordsOf("search_synonyms_5"),
          wordsOf("search_synonyms_6"),
        ],
      },
    },
    meta: { titleSuffix: `· ${branding.name}` },
    components: {
      views: {
        dashboard: { Component: homePage, path: "/" },
        ...pages([...collections, ...shellCollections], [...globals, ...shellGlobals]),
      },
    },
  },
  endpoints,
};

export default config;
