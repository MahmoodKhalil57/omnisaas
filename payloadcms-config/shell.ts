import { t } from "./i18n/index.ts";
import { shell } from "saastemlycrm-design-system/payload";

export const { collections: shellCollections, globals: shellGlobals } = shell({
  kinds: [
    { value: "Alert", label: t("shell_kinds_alert_label"), tone: "error" },
    { value: "Update", label: t("shell_kinds_update_label") },
  ],
});
