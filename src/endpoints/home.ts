import type { Endpoint } from "payload";
import { findAll, refuse, reply, scalar } from "saastemlycrm-design-system/payload";

export interface Home {
  projects: number;
  files: number;
  replacements: number;
  folder: string;
}

export const home: Endpoint = {
  path: "/home",
  method: "get",
  handler: async (req) => {
    if (!req.user) return refuse("Sign in to do this.", 401);
    const workspace = (await req.payload.findGlobal({ slug: "workspace", depth: 0 } as never)) as Record<
      string,
      unknown
    >;
    const [projects, files, replacements] = await Promise.all([
      findAll(req, "projects"),
      findAll(req, "site-files"),
      findAll(req, "changes"),
    ]);
    return reply({
      projects: projects.length,
      files: files.length,
      replacements: replacements.length,
      folder: scalar(workspace.projectsFolder),
    } satisfies Home);
  },
};
