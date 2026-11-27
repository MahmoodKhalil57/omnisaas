import { connection, widgets } from "saastemlycrm-design-system/contracts";
import { words } from "../collections/shared.ts";
import * as link from "../links.ts";

export const homePage = widgets({
  header: {
    eyebrow: words({ en: "OmniSaaS", ar: "OmniSaaS" }),
    heading: words({ en: "Your websites", ar: "مواقعك" }),
    subtitle: words({
      en: "Swap a photo or a file on any of your sites. The new version goes live as soon as you upload it.",
      ar: "بدّل صورة أو ملفًا على أي من مواقعك. تُنشر النسخة الجديدة فور رفعها.",
    }),
    actions: [
      { label: words({ en: "Replace a file", ar: "استبدال ملف" }), href: link.create("changes"), main: true },
      {
        label: words({ en: "Scan projects folder", ar: "فحص مجلد المشاريع" }),
        icon: "sync",
        call: { path: "/scan-projects" },
        reply: true,
      },
      { label: words({ en: "Projects folder", ar: "مجلد المشاريع" }), href: link.global("workspace") },
    ],
  },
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
