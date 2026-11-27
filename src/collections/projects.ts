import type { CollectionConfig, PayloadRequest } from "payload";
import type { CollectionSettings } from "saastemlycrm-design-system/contracts";
import { hostOf, uploadedBase64 } from "../host.ts";
import { idOf, inLanguage, loggedIn, scalar, words } from "./shared.ts";
import * as link from "../links.ts";

type Row = Record<string, unknown>;

export const ruleError = (message: string) => Object.assign(new Error(message), { status: 400, name: "APIError" });

const PROJECTS = { en: "Projects", ar: "المشاريع" };

const kindOf = (mimeType: unknown) => {
  const type = scalar(mimeType);
  return type.startsWith("image/") ? "image" : type || "file";
};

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
          validate: (value: unknown, options: { req?: PayloadRequest }) =>
            /^[\w.-]+\/[\w.-]+$/.test(scalar(value)) ||
            inLanguage(options.req, {
              en: "Write the repository as owner/name, for example MahmoodKhalil57/goldensea.",
              ar: "اكتب المستودع بالشكل owner/name، مثل MahmoodKhalil57/goldensea.",
            }),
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
      validate: (value: unknown, options: { req?: PayloadRequest }) =>
        /^https:\/\/\S+\/$/.test(scalar(value)) ||
        inLanguage(options.req, {
          en: "Write the full site address, starting with https:// and ending with /.",
          ar: "اكتب عنوان الموقع كاملًا، يبدأ بـ https:// وينتهي بـ /.",
        }),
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
  custom: {
    actions: [
      {
        label: words({ en: "Replace", ar: "استبدال" }),
        icon: "upload",
        href: link.create("changes"),
      },
    ],
  } satisfies CollectionSettings,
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

export const Changes: CollectionConfig = {
  slug: "changes",
  labels: { singular: { en: "Replacement", ar: "استبدال" }, plural: { en: "Replacements", ar: "الاستبدالات" } },
  upload: true,
  admin: {
    useAsTitle: "title",
    defaultColumns: ["title", "project", "note", "madeBy", "createdAt"],
    group: PROJECTS,
    description: {
      en: "Every file replaced on a site. A new version goes live as soon as it is uploaded.",
      ar: "كل ملف استُبدل على موقع. تُنشر النسخة الجديدة فور رفعها.",
    },
  },
  defaultSort: "-createdAt",
  access: { read: loggedIn, create: loggedIn, update: () => false, delete: () => false },
  hooks: {
    beforeChange: [
      async ({ data, req, context }: { data: Row; req: PayloadRequest; context?: Row }) => {
        if (context?.seed) return data;
        const t = (text: { en: string; ar: string }) => inLanguage(req, text);
        const target = idOf(data.replaces);
        const file = target
          ? ((await req.payload.findByID({
              collection: "site-files",
              id: target,
              depth: 0,
              disableErrors: true,
            } as never)) as Row | null)
          : null;
        if (!file)
          throw ruleError(t({ en: "Pick the site file to replace.", ar: "اختر ملف الموقع الذي تريد استبداله." }));
        if (kindOf(data.mimeType) !== kindOf(file.mimeType))
          throw ruleError(
            t({
              en: `${scalar(file.path)} is ${kindOf(file.mimeType) === "image" ? "an image" : "a " + scalar(file.mimeType) + " file"}, so its replacement must be one too.`,
              ar: `${scalar(file.path)} ${kindOf(file.mimeType) === "image" ? "صورة" : "ملف " + scalar(file.mimeType)}، لذا يجب أن يكون بديله من النوع نفسه.`,
            }),
          );
        const project = (await req.payload.findByID({
          collection: "projects",
          id: idOf(file.project) ?? "",
          depth: 0,
          disableErrors: true,
        } as never)) as Row | null;
        const name = scalar(project?.name);
        if (!scalar(project?.folder))
          throw ruleError(
            t({
              en: `Scan your projects folder first, so OmniSaaS knows where ${name} lives on this computer.`,
              ar: `افحص مجلد مشاريعك أولًا، ليعرف OmniSaaS مكان ${name} على هذا الكمبيوتر.`,
            }),
          );
        const host = hostOf(req);
        const base64 = await uploadedBase64(req, "changes", scalar(data.filename));
        if (!host || !base64)
          throw ruleError(
            t({ en: "Replacing a file works in the desktop app.", ar: "استبدال الملفات يعمل في تطبيق سطح المكتب." }),
          );
        const note = scalar(data.note);
        const done = (await host("replace_file", {
          folder: scalar(project?.folder),
          path: scalar(file.path),
          base64,
          message: note ? `Replace ${scalar(file.path)}: ${note}` : `Replace ${scalar(file.path)}`,
        }).catch((e: unknown) => {
          throw ruleError(e instanceof Error ? e.message : String(e));
        })) as { commit?: string } | undefined;
        data.commit = scalar(done?.commit);
        data.madeBy = req.user?.id;
        data.project = idOf(file.project);
        data.title = scalar(file.path);
        return data;
      },
    ],
    afterChange: [
      async ({ doc, req, operation, context }: { doc: Row; req: PayloadRequest; operation: string; context?: Row }) => {
        if (context?.seed || operation !== "create") return doc;
        const at = scalar(doc.createdAt) || new Date().toISOString();
        const file = idOf(doc.replaces);
        const project = idOf(doc.project);
        if (file)
          await req.payload.update({
            collection: "site-files",
            id: file,
            data: { liveUrl: scalar(doc.url), mimeType: doc.mimeType, filesize: doc.filesize, changedAt: at },
          } as never);
        if (project) {
          await req.payload.update({ collection: "projects", id: project, data: { lastChangedAt: at } } as never);
        }
        return doc;
      },
    ],
  },
  fields: [
    {
      name: "replaces",
      type: "upload",
      relationTo: "site-files",
      label: { en: "Replaces", ar: "يستبدل" },
      required: true,
      admin: {
        allowCreate: false,
        description: {
          en: "The live file this new version takes the place of. It changes on the site as soon as you save.",
          ar: "الملف المنشور الذي تحل محله هذه النسخة الجديدة. يتغيّر على الموقع فور الحفظ.",
        },
      },
    },
    {
      name: "note",
      type: "text",
      label: { en: "What changed", ar: "ما الذي تغيّر" },
      admin: {
        description: { en: "A few words for the history.", ar: "كلمات قليلة للسجل." },
        placeholder: { en: "e.g. Brighter login photo", ar: "مثال: صورة دخول أكثر إشراقًا" },
      },
    },
    {
      name: "title",
      type: "text",
      label: { en: "File", ar: "الملف" },
      admin: { hidden: true, description: { en: "The path it replaced.", ar: "المسار الذي استبدله." } },
    },
    {
      name: "project",
      type: "relationship",
      relationTo: "projects",
      label: { en: "Project", ar: "المشروع" },
      index: true,
      admin: {
        readOnly: true,
        position: "sidebar",
        description: { en: "Taken from the file it replaced.", ar: "مأخوذ من الملف الذي استبدله." },
      },
    },
    {
      name: "madeBy",
      type: "relationship",
      relationTo: "users",
      label: { en: "Made by", ar: "بواسطة" },
      admin: {
        readOnly: true,
        position: "sidebar",
        description: { en: "Who uploaded the new version.", ar: "من رفع النسخة الجديدة." },
      },
    },
    {
      name: "commit",
      type: "text",
      label: { en: "Commit", ar: "الإيداع" },
      admin: {
        readOnly: true,
        position: "sidebar",
        description: {
          en: "The commit that put this version in the project's repository.",
          ar: "الإيداع الذي وضع هذه النسخة في مستودع المشروع.",
        },
      },
    },
  ],
};
