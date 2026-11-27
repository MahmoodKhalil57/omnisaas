import { t } from "./i18n/index.ts";
import { defineConfig } from "saastemlycrm-design-system/contracts";
import { TODAY, words } from "./collections/shared.ts";
import { Projects, SiteFiles } from "./collections/projects.ts";
import { GherkinTests, GherkinTours, I18nMessages } from "./collections/catalogs.ts";
import { Users } from "./collections/users.ts";
import { withLooks } from "./collections/looks.ts";
import { shellCollections } from "./shell.ts";
import { globals } from "./globals/index.ts";
import { homePage } from "./pages/home.ts";
import { pages } from "./pages.ts";
import { endpoints } from "./endpoints/index.ts";

const collections = withLooks([
  Projects,
  SiteFiles,
  I18nMessages,
  GherkinTests,
  GherkinTours,
  Users,
  ...shellCollections,
]);

const SETUP = words(t("config_setup"));

export default defineConfig({
  localization: {
    locales: [
      { code: "en", label: "English" },
      { code: "ar", label: "العربية", rtl: true },
    ],
    defaultLocale: "en",
    fallback: true,
  },
  admin: {
    user: "users",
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
          ["project", "website", "site", "repository", "repo"],
          ["replacement", "change", "new version", "history"],
          ["file", "photo", "image", "picture", "icon"],
          ["مشروع", "موقع", "مستودع", "project"],
          ["استبدال", "تغيير", "نسخة جديدة", "سجل", "replacement"],
          ["ملف", "صورة", "أيقونة", "file"],
        ],
      },
    },
    meta: { titleSuffix: "· OmniSaaS" },
    components: {
      views: {
        dashboard: { Component: homePage, path: "/" },
        ...pages(collections, globals),
      },
    },
  },
  collections,
  globals,
  endpoints,
});
