import type { CollectionConfig } from "payload";
import { loggedIn, words } from "./shared.ts";

export const Users: CollectionConfig = {
  slug: "users",
  labels: { singular: { en: "User", ar: "مستخدم" }, plural: { en: "Users", ar: "المستخدمون" } },
  auth: true,
  admin: {
    useAsTitle: "name",
    hidden: true,
    description: {
      en: "The one local person using this desktop app. OmniSaaS signs them in by itself.",
      ar: "الشخص المحلي الوحيد الذي يستخدم تطبيق سطح المكتب هذا. يسجّل OmniSaaS دخوله تلقائيًا.",
    },
  },
  access: { read: loggedIn, create: () => false, update: loggedIn, delete: () => false },
  fields: [
    {
      name: "name",
      type: "text",
      label: { en: "Name", ar: "الاسم" },
      required: true,
      admin: {
        description: { en: "How you appear in the dashboard.", ar: "كيف تظهر في لوحة التحكم." },
        placeholder: { en: "e.g. Layla Haddad", ar: "مثال: ليلى حداد" },
      },
    },
    {
      name: "language",
      type: "select",
      label: { en: "Language", ar: "اللغة" },
      defaultValue: "en",
      options: [
        { label: { en: "English", ar: "الإنجليزية" }, value: "en" },
        { label: { en: "العربية (Arabic)", ar: "العربية" }, value: "ar" },
      ],
      admin: {
        position: "sidebar",
        description: { en: "Dashboard language.", ar: "لغة لوحة التحكم." },
        placeholder: words({ en: "English", ar: "الإنجليزية" }),
      },
    },
  ],
};
