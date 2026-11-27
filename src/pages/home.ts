import { connection, header, widgets } from "saastemlycrm-design-system/contracts";
import { homeHeader } from "../format/home.ts";
import { home } from "../queries/home.ts";
import { words } from "../collections/shared.ts";

export const homePage = widgets({
  header: header({ rows: 2, data: home, format: homeHeader }),
  widgets: [
    connection({
      title: words({ en: "GitHub", ar: "GitHub" }),
      subhead: words({
        en: "Uses your GitHub CLI (gh) sign-in to read and replace files in your site repositories.",
        ar: "يستخدم تسجيل دخولك في GitHub CLI (gh) لقراءة الملفات واستبدالها في مستودعات مواقعك.",
      }),
      size: "m",
      rows: 4,
      format: () => ({ provider: "github", label: "GitHub" }),
    }),
    connection({
      title: words({ en: "Cloudflare", ar: "Cloudflare" }),
      subhead: words({
        en: "Uses your Wrangler sign-in to work with your Cloudflare account.",
        ar: "يستخدم تسجيل دخولك في Wrangler للعمل مع حسابك على Cloudflare.",
      }),
      size: "m",
      rows: 4,
      format: () => ({ provider: "cloudflare", label: "Cloudflare" }),
    }),
    {
      title: words({ en: "Projects", ar: "المشاريع" }),
      subhead: words({ en: "Each website you own.", ar: "كل موقع تملكه." }),
      size: "full",
      rows: 6,
      collection: {
        collection: "projects",
        key: "projects",
        layout: "cards",
        columns: ["name", "repo", "siteUrl", "lastChangedAt"],
        sort: "name",
        hide: ["export", "around", "select"],
      },
    },
    {
      title: words({ en: "Recently replaced", ar: "استُبدل مؤخرًا" }),
      subhead: words({ en: "Files that changed on your sites.", ar: "ملفات تغيّرت على مواقعك." }),
      size: "full",
      rows: 6,
      collection: {
        collection: "changes",
        key: "recent",
        layout: "list",
        columns: ["title", "project", "note", "madeBy", "createdAt"],
        sort: "-createdAt",
        hide: ["export", "around", "select"],
      },
    },
  ],
});
