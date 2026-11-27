import { view, type ViewHeader } from "saastemlycrm-design-system/contracts";
import { z } from "zod";
import { homeActions } from "../../payloadcms-config/actions/projects.ts";
import { m } from "../../payloadcms-config/i18n/paraglide/messages.js";
import { home } from "../../validators/home.ts";

export const homeHeaderView = home.pipe(
  z.transform((h): ViewHeader => ({
    eyebrow: m.home_eyebrow(),
    heading: m.home_heading(),
    subtitle: h.folder
      ? m.home_subtitle({ projects: h.projects, files: h.files, messages: h.messages, tests: h.tests })
      : m.home_subtitle_no_folder(),
    actions: homeActions(),
  })),
);

export const homeHeader = view("home header", homeHeaderView);
