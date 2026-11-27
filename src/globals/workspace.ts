import type { GlobalConfig } from "payload";
import { loggedIn } from "../collections/shared.ts";

export const Workspace: GlobalConfig = {
  slug: "workspace",
  label: { en: "Workspace", ar: "مساحة العمل" },
  admin: {
    group: { en: "Configuration", ar: "الإعدادات" },
    description: {
      en: "Where your projects live on this computer.",
      ar: "مكان مشاريعك على هذا الكمبيوتر.",
    },
  },
  access: { read: loggedIn, update: loggedIn },
  fields: [
    {
      name: "projectsFolder",
      type: "text",
      label: { en: "Projects folder", ar: "مجلد المشاريع" },
      admin: {
        description: {
          en: "The folder that holds your projects, one subfolder each. Scan it from the home page to bring them in.",
          ar: "المجلد الذي يضم مشاريعك، مجلد فرعي لكل مشروع. افحصه من الصفحة الرئيسية لإضافتها.",
        },
        placeholder: {
          en: "e.g. C:\\Users\\you\\projects",
          ar: "مثال: C:\\Users\\you\\projects",
        },
      },
    },
    {
      name: "lastScannedAt",
      type: "date",
      label: { en: "Last scanned", ar: "آخر فحص" },
      admin: {
        readOnly: true,
        position: "sidebar",
        date: { pickerAppearance: "dayAndTime" },
        description: { en: "When the folder was last scanned.", ar: "آخر مرة فُحص فيها المجلد." },
      },
    },
  ],
};
