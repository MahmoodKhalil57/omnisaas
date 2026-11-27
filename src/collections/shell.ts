import type { Access, CollectionConfig } from "payload";
import { tones } from "saastemlycrm-design-system/contracts";
import { loggedIn, words } from "./shared.ts";

const own: Access = ({ req }) => (req.user ? { user: { equals: req.user.id } } : false);

export const Notifications: CollectionConfig = {
  slug: "notifications",
  labels: { singular: { en: "Notification", ar: "إشعار" }, plural: { en: "Notifications", ar: "الإشعارات" } },
  admin: { useAsTitle: "title", defaultColumns: ["at", "title", "kind", "read"], group: { en: "Team", ar: "الفريق" } },
  defaultSort: "-at",
  access: { read: own, create: loggedIn, update: own, delete: own },
  fields: [
    {
      name: "user",
      type: "relationship",
      label: { en: "User", ar: "المستخدم" },
      relationTo: "users",
      required: true,
      index: true,
      defaultValue: ({ user }: { user?: { id?: string } }) => user?.id,
      admin: {
        position: "sidebar",
        description: { en: "The person who sees it in their bell.", ar: "الشخص الذي يراه في جرس الإشعارات." },
        placeholder: words({ en: "Search users", ar: "ابحث في المستخدمين" }),
      },
    },
    {
      name: "title",
      type: "text",
      label: { en: "Title", ar: "العنوان" },
      localized: true,
      required: true,
      admin: {
        description: { en: "The headline they read first.", ar: "العنوان الذي يقرؤه أولًا." },
        placeholder: {
          en: "e.g. Omar replaced a file on Golden Sea",
          ar: "مثال: استبدل عمر ملفًا على Golden Sea",
        },
      },
    },
    {
      name: "detail",
      type: "text",
      label: { en: "Detail", ar: "التفاصيل" },
      localized: true,
      admin: {
        description: { en: "One more line of context.", ar: "سطر إضافي للسياق." },
        placeholder: { en: "e.g. Omar replaced the login photo.", ar: "مثال: استبدل عمر صورة الدخول." },
      },
    },
    {
      type: "row",
      fields: [
        {
          name: "kind",
          type: "select",
          label: { en: "Kind", ar: "النوع" },
          required: true,
          defaultValue: "Update",
          options: [
            { value: "Replaced", label: { en: "File replaced", ar: "ملف مستبدل" } },
            { value: "Alert", label: { en: "Alert", ar: "تنبيه" } },
            { value: "Update", label: { en: "Update", ar: "تحديث" } },
          ],
          custom: tones({ Replaced: "info", Alert: "error" }),
          admin: {
            description: { en: "What sort of news it is.", ar: "نوع الخبر." },
            placeholder: words({ en: "Pick a kind", ar: "اختر نوعًا" }),
          },
        },
        {
          name: "href",
          type: "text",
          label: { en: "Link", ar: "الرابط" },
          admin: {
            description: { en: "The dashboard page it opens.", ar: "صفحة لوحة التحكم التي يفتحها." },
            placeholder: { en: "e.g. /collections/projects/goldensea", ar: "مثال: /collections/projects/goldensea" },
          },
        },
      ],
    },
    {
      name: "at",
      type: "date",
      label: { en: "At", ar: "الوقت" },
      required: true,
      defaultValue: () => new Date().toISOString(),
      admin: {
        position: "sidebar",
        date: { pickerAppearance: "dayAndTime" },
        description: { en: "When it was sent.", ar: "وقت إرساله." },
      },
    },
    {
      name: "read",
      type: "checkbox",
      label: { en: "Read", ar: "مقروء" },
      defaultValue: false,
      admin: {
        position: "sidebar",
        description: { en: "Set once the person has opened it.", ar: "يُضبط بعد أن يفتحه الشخص." },
      },
    },
  ],
};

export const Bookmarks: CollectionConfig = {
  slug: "bookmarks",
  labels: { singular: { en: "Bookmark", ar: "إشارة مرجعية" }, plural: { en: "Bookmarks", ar: "الإشارات المرجعية" } },
  admin: { useAsTitle: "label", defaultColumns: ["label", "href"], group: { en: "Team", ar: "الفريق" }, hidden: true },
  defaultSort: "createdAt",
  access: { read: own, create: loggedIn, update: own, delete: own },
  fields: [
    {
      name: "user",
      type: "relationship",
      label: { en: "User", ar: "المستخدم" },
      relationTo: "users",
      required: true,
      index: true,
      defaultValue: ({ user }: { user?: { id?: string } }) => user?.id,
      admin: {
        description: { en: "The person whose list it is in.", ar: "الشخص الذي تخصه القائمة." },
        placeholder: words({ en: "Search users", ar: "ابحث في المستخدمين" }),
      },
    },
    {
      name: "label",
      type: "text",
      label: { en: "Label", ar: "التسمية" },
      required: true,
      admin: {
        description: { en: "The name shown in the side panel.", ar: "الاسم الظاهر في اللوحة الجانبية." },
        placeholder: { en: "e.g. Recent replacements", ar: "مثال: الاستبدالات الأخيرة" },
      },
    },
    {
      name: "href",
      type: "text",
      label: { en: "Href", ar: "الرابط" },
      required: true,
      admin: {
        description: { en: "The dashboard page it opens.", ar: "صفحة لوحة التحكم التي يفتحها." },
        placeholder: { en: "e.g. /collections/changes", ar: "مثال: /collections/changes" },
      },
    },
  ],
};
