import type { ViewHeader } from "saastemlycrm-design-system/contracts";
import { homeActions } from "../actions/projects.ts";
import type { Home } from "../endpoints/home.ts";
import { m } from "../i18n/paraglide/messages.js";

export const homeHeader = (h: Home): ViewHeader => ({
  eyebrow: m.home_eyebrow(),
  heading: m.home_heading(),
  subtitle: h.folder
    ? m.home_subtitle({ projects: h.projects, files: h.files, messages: h.messages, tests: h.tests })
    : m.home_subtitle_no_folder(),
  actions: homeActions(),
});
