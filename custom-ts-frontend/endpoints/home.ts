import type { ViewEndpoint } from "saastemlycrm-design-system/payload";
import { findAll, refuse, reply, scalar } from "saastemlycrm-design-system/payload";
import { home as homeData } from "../../validators/home.ts";
import type { At } from "saastemlycrm-design-system/contracts";

export const homeHandler: At<ViewEndpoint, ["handler"]> = async (req) => {
  if (!req.user) return refuse("Sign in to do this.", 401);
  const workspace = (await req.payload.findGlobal({ slug: "workspace", depth: 0 } as never)) as Record<string, unknown>;
  const [projects, files, messages, tests, tours] = await Promise.all(
    ["projects", "site-files", "i18n-messages", "gherkin-tests", "gherkin-tours"].map((c) => findAll(req, c)),
  );
  return reply(
    homeData.parse({
      projects: projects!.length,
      files: files!.length,
      messages: messages!.length,
      tests: tests!.length,
      tours: tours!.length,
      folder: scalar(workspace.projectsFolder),
    }),
  );
};
