import type { Endpoint, PayloadRequest } from "payload";
import { findAll, hostOf, refuse, reply } from "saastemlycrm-design-system/payload";
import { inLanguage, scalar } from "../collections/shared.ts";
import { pagesUrl, repoFromRemote, siteFile, slug } from "../../transformers/files.ts";
import { featureRows, messageRows } from "../../transformers/catalogs.ts";
import { localProjects } from "../../validators/scan.ts";

type Row = Record<string, unknown>;

async function syncRows(req: PayloadRequest, collection: string, project: string, rows: { id: string }[]) {
  const known = new Map(
    (await findAll(req, collection, { project: { equals: project } })).map((x) => [scalar(x.id), x]),
  );
  for (const row of rows) {
    const old = known.get(row.id);
    if (!old) await req.payload.create({ collection, data: row } as never);
    else if (Object.entries(row).some(([key, value]) => key !== "project" && old[key] !== value))
      await req.payload.update({ collection, id: row.id, data: row } as never);
    known.delete(row.id);
  }
  for (const gone of known.keys()) await req.payload.delete({ collection, id: gone } as never);
  return rows.length;
}

const say = (req: PayloadRequest, text: { en: string; ar: string }) => inLanguage(req, text);

const freeId = (taken: Set<string>, base: string) => {
  let id = base;
  for (let n = 2; taken.has(id); n++) id = `${base}-${n}`;
  taken.add(id);
  return id;
};

export const scanProjects: Endpoint = {
  path: "/scan-projects",
  method: "post",
  handler: async (req) => {
    if (!req.user) return refuse(say(req, { en: "Sign in to do this.", ar: "سجّل الدخول للقيام بهذا." }), 401);
    const workspace = (await req.payload.findGlobal({ slug: "workspace", depth: 0 } as never)) as Row;
    const folder = scalar(workspace.projectsFolder).trim();
    if (!folder) return refuse(say(req, { en: "Set your projects folder first.", ar: "حدّد مجلد مشاريعك أولًا." }), 400);
    const host = hostOf(req);
    if (!host)
      return refuse(
        say(req, { en: "Scanning a folder works in the desktop app.", ar: "فحص المجلد يعمل في تطبيق سطح المكتب." }),
        400,
      );
    let found: ReturnType<typeof localProjects.parse>;
    try {
      found = localProjects.parse(await host("scan_projects", { folder }));
    } catch (e) {
      return refuse(e instanceof Error ? e.message : String(e), 400);
    }

    const projects = await findAll(req, "projects");
    const taken = new Set(projects.map((p) => scalar(p.id)));
    let added = 0;
    let updated = 0;
    let filesAdded = 0;
    let filesRemoved = 0;
    let messages = 0;
    let tests = 0;
    let tours = 0;
    let skipped = 0;

    for (const local of found) {
      const repo = repoFromRemote.parse(local.remote);
      if (!repo) {
        skipped++;
        continue;
      }
      let project = projects.find((p) => p.repo === repo) ?? projects.find((p) => p.folder === local.folder);
      if (!project) {
        project = (await req.payload.create({
          collection: "projects",
          data: {
            id: freeId(taken, slug.parse(local.name)),
            name: local.name,
            repo,
            branch: local.branch || "main",
            siteUrl: pagesUrl.parse(repo),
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
      const existing = await findAll(req, "site-files", { project: { equals: id } });
      const wanted = local.files.filter((f) => f.path.startsWith("public/"));
      const keep = new Set<string>();
      for (const f of wanted) {
        const file = siteFile.parse({ project: target, path: f.path, size: f.size });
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
      const texts = local.texts;
      messages += await syncRows(req, "i18n-messages", id, messageRows.parse({ project: id, texts }));
      tests += await syncRows(req, "gherkin-tests", id, featureRows.parse({ project: id, texts, tours: false }));
      tours += await syncRows(req, "gherkin-tours", id, featureRows.parse({ project: id, texts, tours: true }));
    }

    await req.payload.updateGlobal({
      slug: "workspace",
      data: { lastScannedAt: new Date().toISOString() },
    } as never);
    const summary = say(req, {
      en: `Scanned ${folder}: ${added} new, ${updated} updated, ${filesAdded} files added, ${filesRemoved} removed. Read ${messages} messages, ${tests} Gherkin tests and ${tours} tours.`,
      ar: `فُحص ${folder}: ${added} جديد، ${updated} محدَّث، أُضيف ${filesAdded} ملف، وأُزيل ${filesRemoved}. قُرئت ${messages} رسالة و${tests} اختبار Gherkin و${tours} جولة.`,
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
    return reply({ message: summary + note });
  },
};
