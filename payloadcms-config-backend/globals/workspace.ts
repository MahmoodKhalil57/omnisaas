import type { Config } from "../../lib/config.ts";
import { t } from "../../lib/i18n.ts";
import type { GlobalConfig } from "payload";

export const Workspace: Config<GlobalConfig> = {
  slug: "workspace",
  label: t("globals_workspace_workspace_label"),
  admin: {
    group: t("globals_workspace_workspace_group"),
    description: t("globals_workspace_workspace_description"),
  },
  access: { read: "#lib.collections.loggedIn", update: "#lib.collections.loggedIn" },
  fields: [
    {
      name: "projectsFolder",
      type: "text",
      label: t("globals_workspace_workspace_projects_folder_label"),
      admin: {
        description: t("globals_workspace_workspace_projects_folder_description"),
        placeholder: t("globals_workspace_workspace_projects_folder_placeholder"),
      },
    },
    {
      name: "lastScannedAt",
      type: "date",
      label: t("globals_workspace_workspace_last_scanned_at_label"),
      admin: {
        readOnly: true,
        position: "sidebar",
        date: { pickerAppearance: "dayAndTime" },
        description: t("globals_workspace_workspace_last_scanned_at_description"),
      },
    },
  ],
};
