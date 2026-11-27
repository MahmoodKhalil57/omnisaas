import type { CollectionConfig } from "payload";
import { field, transform } from "saastemlycrm-design-system/payload";
import * as validators from "../../validators/projects.ts";
import { loggedIn } from "./shared.ts";

type Row = Record<string, unknown>;

const PROJECTS = { en: "Projects", ar: "المشاريع" };

export const Projects: CollectionConfig = {
  slug: "projects",
  labels: { singular: { en: "Project", ar: "مشروع" }, plural: PROJECTS },
  admin: {
    useAsTitle: "name",
    defaultColumns: ["name", "repo", "siteUrl", "lastChangedAt"],
    group: PROJECTS,
    description: {
      en: "Each website you own, connected through its GitHub repository.",
      ar: "كل موقع تملكه، مربوط عبر مستودعه على GitHub.",
    },
  },
  access: { read: loggedIn, create: loggedIn, update: loggedIn, delete: loggedIn },
  fields: [
    {
      name: "name",
      type: "text",
      label: { en: "Name", ar: "الاسم" },
      required: true,
      unique: true,
      admin: {
        description: { en: "What you call this website.", ar: "الاسم الذي تطلقه على هذا الموقع." },
        placeholder: { en: "e.g. Golden Sea", ar: "مثال: Golden Sea" },
      },
    },
    {
      type: "row",
      fields: [
        {
          name: "repo",
          type: "text",
          label: { en: "GitHub repository", ar: "مستودع GitHub" },
          required: true,
          validate: field(validators.repo),
          hooks: { beforeValidate: [transform(validators.repo)] },
          admin: {
            description: {
              en: "The owner and name from the repository's GitHub address.",
              ar: "المالك والاسم من عنوان المستودع على GitHub.",
            },
            placeholder: { en: "e.g. MahmoodKhalil57/goldensea", ar: "مثال: MahmoodKhalil57/goldensea" },
          },
        },
        {
          name: "branch",
          type: "text",
          label: { en: "Branch", ar: "الفرع" },
          required: true,
          defaultValue: "main",
          admin: {
            description: { en: "Where replaced files are saved.", ar: "المكان الذي تُحفظ فيه الملفات المستبدلة." },
            placeholder: { en: "e.g. main", ar: "مثال: main" },
          },
        },
      ],
    },
    {
      name: "siteUrl",
      type: "text",
      label: { en: "Live site", ar: "الموقع المباشر" },
      required: true,
      validate: field(validators.siteUrl),
      hooks: { beforeValidate: [transform(validators.siteUrl)] },
      admin: {
        description: { en: "The address people visit.", ar: "العنوان الذي يزوره الناس." },
        placeholder: {
          en: "e.g. https://mahmoodkhalil57.github.io/goldensea/",
          ar: "مثال: https://mahmoodkhalil57.github.io/goldensea/",
        },
      },
    },
    {
      name: "folder",
      type: "text",
      label: { en: "Folder on this computer", ar: "المجلد على هذا الكمبيوتر" },
      admin: {
        readOnly: true,
        position: "sidebar",
        description: {
          en: "Where the project was found when the projects folder was scanned.",
          ar: "مكان المشروع عند فحص مجلد المشاريع.",
        },
      },
    },
    {
      name: "lastChangedAt",
      type: "date",
      label: { en: "Last changed", ar: "آخر تغيير" },
      admin: {
        readOnly: true,
        position: "sidebar",
        date: { pickerAppearance: "dayAndTime" },
        description: { en: "When a file was last replaced.", ar: "آخر مرة استُبدل فيها ملف." },
      },
    },
  ],
};

export const SiteFiles: CollectionConfig = {
  slug: "site-files",
  labels: { singular: { en: "Site file", ar: "ملف الموقع" }, plural: { en: "Site files", ar: "ملفات الموقع" } },
  upload: true,
  admin: {
    useAsTitle: "path",
    defaultColumns: ["path", "project", "changedAt"],
    group: PROJECTS,
    description: {
      en: "The photos, icons and pages in each project's public folder, as they are live now.",
      ar: "الصور والأيقونات والصفحات في المجلد العام لكل مشروع، كما هي الآن على الموقع.",
    },
  },
  access: { read: loggedIn, create: () => false, update: () => false, delete: () => false },
  hooks: {
    afterRead: [
      ({ doc }: { doc: Row }) => {
        if (typeof doc.liveUrl === "string" && doc.liveUrl) doc.url = doc.liveUrl;
        return doc;
      },
    ],
  },
  fields: [
    {
      name: "path",
      type: "text",
      label: { en: "Path", ar: "المسار" },
      required: true,
      admin: {
        readOnly: true,
        description: { en: "Where the file sits in the project.", ar: "مكان الملف في المشروع." },
      },
    },
    {
      name: "project",
      type: "relationship",
      relationTo: "projects",
      label: { en: "Project", ar: "المشروع" },
      required: true,
      index: true,
      admin: { readOnly: true, description: { en: "The website it belongs to.", ar: "الموقع الذي ينتمي إليه." } },
    },
    {
      name: "liveUrl",
      type: "text",
      label: { en: "Live address", ar: "العنوان المباشر" },
      admin: {
        readOnly: true,
        description: { en: "Where visitors see this file.", ar: "المكان الذي يرى فيه الزوار هذا الملف." },
      },
    },
    {
      name: "changedAt",
      type: "date",
      label: { en: "Last replaced", ar: "آخر استبدال" },
      admin: {
        readOnly: true,
        position: "sidebar",
        date: { pickerAppearance: "dayAndTime" },
        description: { en: "When a new version last went live.", ar: "آخر مرة نُشرت فيها نسخة جديدة." },
      },
    },
  ],
};
