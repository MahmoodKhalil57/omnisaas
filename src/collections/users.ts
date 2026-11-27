import type { CollectionConfig } from "payload";
import { isOwner, owner, ROLE_OPTIONS, words } from "./shared.ts";

export const Users: CollectionConfig = {
  slug: "users",
  labels: { singular: { en: "User", ar: "مستخدم" }, plural: { en: "Users", ar: "المستخدمون" } },
  auth: true,
  admin: {
    useAsTitle: "name",
    defaultColumns: ["name", "email", "role"],
    group: { en: "Team", ar: "الفريق" },
  },
  access: {
    read: ({ req }) => Boolean(req.user),
    create: owner,
    update: ({ req, id }) => isOwner(req) || req.user?.id === id,
    delete: owner,
  },
  fields: [
    {
      name: "name",
      type: "text",
      label: { en: "Name", ar: "الاسم" },
      required: true,
      admin: {
        description: { en: "How this person appears across the dashboard.", ar: "كيف يظهر هذا الشخص في لوحة التحكم." },
        placeholder: { en: "e.g. Layla Haddad", ar: "مثال: ليلى حداد" },
      },
    },
    {
      name: "initials",
      type: "text",
      label: { en: "Initials", ar: "الأحرف الأولى" },
      maxLength: 3,
      admin: {
        position: "sidebar",
        description: { en: "Two or three letters shown on avatars.", ar: "حرفان أو ثلاثة تظهر على الصورة الرمزية." },
        placeholder: { en: "e.g. LH", ar: "مثال: LH" },
      },
    },
    {
      name: "role",
      type: "select",
      label: { en: "Role", ar: "الدور" },
      required: true,
      defaultValue: "editor",
      options: ROLE_OPTIONS,
      access: { update: ({ req }) => isOwner(req) },
      admin: {
        description: { en: "Decides what this person can do.", ar: "يحدد ما يمكن لهذا الشخص فعله." },
        placeholder: words({ en: "Pick a role", ar: "اختر دورًا" }),
      },
      custom: {
        about: {
          en: "Owners connect projects and publish changes. Editors prepare changes for an owner to publish.",
          ar: "المالكون يربطون المشاريع وينشرون التغييرات. المحررون يجهّزون التغييرات لينشرها المالك.",
        },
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
        description: { en: "Dashboard language for this person.", ar: "لغة لوحة التحكم لهذا الشخص." },
        placeholder: words({ en: "English", ar: "الإنجليزية" }),
      },
    },
  ],
};
