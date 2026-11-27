import { shell } from "saastemlycrm-design-system/payload";

export const { collections: shellCollections, globals: shellGlobals } = shell({
  kinds: [
    { value: "Alert", label: { en: "Alert", ar: "تنبيه" }, tone: "error" },
    { value: "Update", label: { en: "Update", ar: "تحديث" } },
  ],
});
