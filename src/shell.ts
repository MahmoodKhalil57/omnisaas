import { shell } from "saastemlycrm-design-system/payload";

export const { collections: shellCollections, globals: shellGlobals } = shell({
  kinds: [
    { value: "Replaced", label: { en: "File replaced", ar: "ملف مستبدل" }, tone: "info" },
    { value: "Alert", label: { en: "Alert", ar: "تنبيه" }, tone: "error" },
    { value: "Update", label: { en: "Update", ar: "تحديث" } },
  ],
});
