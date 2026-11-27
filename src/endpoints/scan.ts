import type { Endpoint, PayloadRequest } from "payload";
import { inLanguage, scalar } from "../collections/shared.ts";
import { pagesUrl, repoOf, siteFile, slug } from "../files.ts";

type Row = Record<string, unknown>;
type Host = (command: string, args?: Record<string, unknown>) => Promise<unknown>;

export interface LocalProject {
  folder: string;
  name: string;
  remote?: string | null;
  branch?: string | null;
  files: { path: string; size: number }[];
}

const json = (body: unknown, status = 200) => Response.json(body, { status });
const deny = (message: string, status: number) => json({ errors: [{ message }] }, status);
const say = (req: PayloadRequest, text: { en: string; ar: string }) => inLanguage(req, text);

const all = async (req: PayloadRequest, collection: string, where?: Row) =>
  (
    await req.payload.find({
      collection,
      pagination: false,
      depth: 0,
      ...(where ? { where } : {}),
    } as never)
  ).docs as Row[];

const freeId = (taken: Set<string>, base: string) => {
  let id = base;
  for (let n = 2; taken.has(id); n++) id = `${base}-${n}`;
  taken.add(id);
  return id;
};

const scanProjects: Endpoint = {
  path: "/scan-projects",
  method: "post",
  handler: async (req) => {
    if (!req.user) return deny(say(req, { en: "Sign in to do this.", ar: "سجّل الدخول للقيام بهذا." }), 401);
    const workspace = (await req.payload.findGlobal({ slug: "workspace", depth: 0 } as never)) as Row;
    const folder = scalar(workspace.projectsFolder).trim();
    if (!folder) return deny(say(req, { en: "Set your projects folder first.", ar: "حدّد مجلد مشاريعك أولًا." }), 400);
    const host = req.context?.host as Host | undefined;
    if (!host)
      return deny(
        say(req, { en: "Scanning a folder works in the desktop app.", ar: "فحص المجلد يعمل في تطبيق سطح المكتب." }),
        501,
      );
    let found: LocalProject[];
    try {
      found = (await host("scan_projects", { folder })) as LocalProject[];
    } catch (e) {
      return deny(e instanceof Error ? e.message : String(e), 400);
    }

    const projects = await all(req, "projects");
    const taken = new Set(projects.map((p) => scalar(p.id)));
    let added = 0;
    let updated = 0;
    let filesAdded = 0;
    let filesRemoved = 0;
    let skipped = 0;

    for (const local of found) {
      const repo = repoOf(local.remote);
      if (!repo) {
        skipped++;
        continue;
      }
      let project = projects.find((p) => p.repo === repo) ?? projects.find((p) => p.folder === local.folder);
      if (!project) {
        project = (await req.payload.create({
          collection: "projects",
          data: {
            id: freeId(taken, slug(local.name)),
            name: local.name,
            repo,
            branch: local.branch || "main",
            siteUrl: pagesUrl(repo),
            folder: local.folder,
          },
        } as never)) as Row;
        projects.push(project);
        added++;
      } else {
        const branch = local.branch || scalar(project.branch) || "main";
        if (project.folder !== local.folder || project.branch !== branch)
          await req.payload.update({
            collection: "projects",
            id: scalar(project.id),
            data: { folder: local.folder, branch },
          } as never);
        updated++;
      }
      const id = scalar(project.id);
      const target = { id, siteUrl: scalar(project.siteUrl) };
      const existing = await all(req, "site-files", { project: { equals: id } });
      const wanted = local.files.filter((f) => f.path.startsWith("public/"));
      const keep = new Set<string>();
      for (const f of wanted) {
        const file = siteFile(target, f.path, f.size);
        keep.add(file.id);
        const known = existing.find((x) => x.id === file.id);
        if (!known) {
          await req.payload.create({ collection: "site-files", data: file } as never);
          filesAdded++;
        } else if (known.filesize !== f.size && !known.changedAt)
          await req.payload.update({ collection: "site-files", id: file.id, data: { filesize: f.size } } as never);
      }
      for (const gone of existing.filter((x) => !keep.has(scalar(x.id)))) {
        await req.payload.delete({ collection: "site-files", id: scalar(gone.id) } as never);
        filesRemoved++;
      }
    }

    await req.payload.updateGlobal({
      slug: "workspace",
      data: { lastScannedAt: new Date().toISOString() },
    } as never);
    const summary = say(req, {
      en: `Scanned ${folder}: ${added} new, ${updated} updated, ${filesAdded} files added, ${filesRemoved} removed.`,
      ar: `فُحص ${folder}: ${added} جديد، ${updated} محدَّث، أُضيف ${filesAdded} ملف، وأُزيل ${filesRemoved}.`,
    });
    const note = skipped
      ? " " +
        say(req, {
          en:
            skipped === 1
              ? "Skipped 1 folder that isn't a GitHub repository."
              : `Skipped ${skipped} folders that aren't GitHub repositories.`,
          ar: `تُخطّي ${skipped} من المجلدات لأنها ليست مستودعات على GitHub.`,
        })
      : "";
    return json({ message: summary + note });
  },
};

export const endpoints: Endpoint[] = [scanProjects];
