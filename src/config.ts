import { defineConfig } from "saastemlycrm-design-system/contracts";
import { TODAY, words } from "./collections/shared.ts";
import { Changes, Projects, SiteFiles } from "./collections/projects.ts";
import { Bookmarks, Notifications } from "./collections/shell.ts";
import { Users } from "./collections/users.ts";
import { withLooks } from "./collections/looks.ts";
import { GuideTopics, Tours } from "./globals/dashboard.ts";
import { globals } from "./globals/index.ts";
import { homePage } from "./pages/home.ts";
import { pages } from "./pages.ts";
import { endpoints } from "./endpoints/scan.ts";

const collections = withLooks([Projects, SiteFiles, Changes, Users, Notifications, Bookmarks, GuideTopics, Tours]);

const SETUP = words({ en: "Setup", ar: "التهيئة" });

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
            label: words({ en: "Projects", ar: "المشاريع" }),
            icon: "globe",
            section: words({ en: "Sites", ar: "المواقع" }),
          },
          { label: words({ en: "Team", ar: "الفريق" }), icon: "user", section: SETUP },
          { label: words({ en: "Configuration", ar: "الإعدادات" }), icon: "settings", section: SETUP },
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
