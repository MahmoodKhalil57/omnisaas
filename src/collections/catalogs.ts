import type { CollectionConfig } from "payload";
import { slug } from "./files.ts";
import { loggedIn } from "./shared.ts";

const PROJECTS = { en: "Projects", ar: "المشاريع" };
const READ_ONLY: CollectionConfig["access"] = {
  read: loggedIn,
  create: () => false,
  update: () => false,
  delete: () => false,
};

export interface Text {
  path: string;
  text: string;
}

export interface MessageRow {
  id: string;
  project: string;
  catalog: string;
  key: string;
  en: string;
  ar: string;
}

export interface FeatureRow {
  id: string;
  project: string;
  path: string;
  feature: string;
  scenarios: number;
  text: string;
}

const catalogOf = (path: string) => path.replace(/\/[^/]+\.json$/, "");
const localeOf = (path: string) => /\/([^/]+)\.json$/.exec(path)?.[1] ?? "";

export function messageRows(project: string, texts: Text[]): MessageRow[] {
  const catalogs = new Map<string, Record<string, Record<string, string>>>();
  for (const t of texts.filter((x) => x.path.startsWith("messages/") && x.path.endsWith(".json"))) {
    let parsed: unknown;
    try {
      parsed = JSON.parse(t.text);
    } catch {
      continue;
    }
    if (!parsed || typeof parsed !== "object") continue;
    const catalog = catalogs.get(catalogOf(t.path)) ?? {};
    catalog[localeOf(t.path)] = Object.fromEntries(
      Object.entries(parsed as Record<string, unknown>).filter(([, v]) => typeof v === "string"),
    ) as Record<string, string>;
    catalogs.set(catalogOf(t.path), catalog);
  }
  return [...catalogs].flatMap(([catalog, locales]) => {
    const keys = [...new Set(Object.values(locales).flatMap((l) => Object.keys(l)))].sort();
    return keys.map((key) => ({
      id: `${project}--${slug(catalog)}--${key}`,
      project,
      catalog,
      key,
      en: locales.en?.[key] ?? "",
      ar: locales.ar?.[key] ?? "",
    }));
  });
}

export function featureRows(project: string, texts: Text[], tours: boolean): FeatureRow[] {
  return texts
    .filter((t) => t.path.endsWith(".feature") && t.path.startsWith("features/tours/") === tours)
    .map((t) => ({
      id: `${project}--${slug(t.path)}`,
      project,
      path: t.path,
      feature: /^\s*Feature:\s*(.+)$/m.exec(t.text)?.[1]?.trim() ?? t.path,
      scenarios: (t.text.match(/^\s*Scenario( Outline)?:/gm) ?? []).length,
      text: t.text,
    }));
}

const project = {
  name: "project",
  type: "relationship" as const,
  relationTo: "projects",
  label: { en: "Project", ar: "المشروع" },
  required: true,
  index: true,
  admin: { readOnly: true, description: { en: "The project it came from.", ar: "المشروع الذي جاء منه." } },
};

export const I18nMessages: CollectionConfig = {
  slug: "i18n-messages",
  labels: { singular: { en: "Message", ar: "رسالة" }, plural: { en: "Messages", ar: "الرسائل" } },
  admin: {
    useAsTitle: "key",
    defaultColumns: ["key", "en", "ar", "catalog", "project"],
    group: PROJECTS,
    description: {
      en: "Every piece of interface text in your projects, in English and Arabic side by side.",
      ar: "كل نص في واجهات مشاريعك، بالإنجليزية والعربية جنبًا إلى جنب.",
    },
  },
  access: READ_ONLY,
  fields: [
    {
      name: "key",
      type: "text",
      label: { en: "Key", ar: "المفتاح" },
      required: true,
      admin: { readOnly: true, description: { en: "The name the code uses.", ar: "الاسم الذي يستخدمه الكود." } },
    },
    {
      name: "en",
      type: "textarea",
      label: { en: "English", ar: "الإنجليزية" },
      admin: { readOnly: true, description: { en: "The English text.", ar: "النص الإنجليزي." } },
    },
    {
      name: "ar",
      type: "textarea",
      label: { en: "Arabic", ar: "العربية" },
      admin: { readOnly: true, description: { en: "The Arabic text.", ar: "النص العربي." } },
    },
    {
      name: "catalog",
      type: "text",
      label: { en: "Catalog", ar: "الفهرس" },
      admin: {
        readOnly: true,
        position: "sidebar",
        description: { en: "The folder the message lives in.", ar: "المجلد الذي توجد فيه الرسالة." },
      },
    },
    project,
  ],
};

const features = (tours: boolean): CollectionConfig => ({
  slug: tours ? "gherkin-tours" : "gherkin-tests",
  labels: tours
    ? { singular: { en: "Tour", ar: "جولة" }, plural: { en: "Gherkin tours", ar: "جولات Gherkin" } }
    : {
        singular: { en: "Gherkin test", ar: "اختبار Gherkin" },
        plural: { en: "Gherkin tests", ar: "اختبارات Gherkin" },
      },
  admin: {
    useAsTitle: "feature",
    defaultColumns: ["feature", "scenarios", "path", "project"],
    group: PROJECTS,
    description: tours
      ? { en: "The guided tours written in Gherkin.", ar: "الجولات الإرشادية المكتوبة بلغة Gherkin." }
      : {
          en: "The business rules each project checks, written in plain Gherkin.",
          ar: "قواعد العمل التي يتحقق منها كل مشروع، مكتوبة بلغة Gherkin البسيطة.",
        },
  },
  access: READ_ONLY,
  fields: [
    {
      name: "feature",
      type: "text",
      label: { en: "Feature", ar: "الميزة" },
      required: true,
      admin: { readOnly: true, description: { en: "The feature's title.", ar: "عنوان الميزة." } },
    },
    {
      name: "scenarios",
      type: "number",
      label: { en: "Scenarios", ar: "السيناريوهات" },
      admin: { readOnly: true, description: { en: "How many scenarios it has.", ar: "عدد سيناريوهاتها." } },
    },
    {
      name: "path",
      type: "text",
      label: { en: "File", ar: "الملف" },
      admin: {
        readOnly: true,
        position: "sidebar",
        description: { en: "Where it lives in the project.", ar: "مكانه في المشروع." },
      },
    },
    {
      name: "text",
      type: "textarea",
      label: { en: "Text", ar: "النص" },
      admin: { readOnly: true, rows: 16, description: { en: "The Gherkin itself.", ar: "نص Gherkin نفسه." } },
    },
    project,
  ],
});

export const GherkinTests = features(false);
export const GherkinTours = features(true);
