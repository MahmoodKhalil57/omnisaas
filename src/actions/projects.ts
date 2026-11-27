import type { Action, CollectionAction } from "saastemlycrm-design-system/contracts";
import { m } from "../i18n/paraglide/messages.js";
import * as link from "../links.ts";

export const replaceFile = (): Action => ({ label: m.action_replace_file(), href: link.create("changes"), main: true });

export const scanFolder = (): Action => ({
  label: m.action_scan_folder(),
  icon: "sync",
  call: { path: "/scan-projects" },
  reply: true,
});

export const projectsFolder = (): Action => ({ label: m.action_projects_folder(), href: link.global("workspace") });

export const homeActions = (): Action[] => [replaceFile(), scanFolder(), projectsFolder()];

export const replaceSiteFile = (): CollectionAction => ({
  label: m.action_replace(),
  icon: "upload",
  href: link.create("changes"),
});
