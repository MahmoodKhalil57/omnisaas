import type { Action } from "saastemlycrm-design-system/contracts";
import { m } from "../i18n/paraglide/messages.js";
import * as link from "../links.ts";

export const scanFolder = (): Action => ({
  label: m.action_scan_folder(),
  icon: "sync",
  main: true,
  call: { path: "/scan-projects" },
  reply: true,
});

export const projectsFolder = (): Action => ({ label: m.action_projects_folder(), href: link.global("workspace") });

export const homeActions = (): Action[] => [scanFolder(), projectsFolder()];
