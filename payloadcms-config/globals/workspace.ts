import { t } from "../i18n/index.ts";
import type { GlobalConfig } from "payload";
import { loggedIn } from "../collections/shared.ts";

export const Workspace: GlobalConfig = {
  slug: "workspace",
  label: t("globals_workspace_workspace_label"),
  admin: {
    group: t("globals_workspace_workspace_group"),
    description: t("globals_workspace_workspace_description"),
  },
  access: { read: loggedIn, update: loggedIn },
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
