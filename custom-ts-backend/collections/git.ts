import type { CollectionConfig, PayloadRequest } from "payload";
import { findAll, hostOf } from "saastemlycrm-design-system/payload";
import type { At } from "saastemlycrm-design-system/contracts";
import { scalar } from "../../lib/collections.ts";
import { t } from "../../lib/i18n.ts";
import { editable, runningScripts } from "../../validators/git.ts";
import { say, type Row } from "../endpoints/scan.ts";

const failed = (e: unknown) => (e instanceof Error ? e.message : String(e));

async function write(req: PayloadRequest, project: unknown, path: string, text: string) {
  const host = hostOf(req);
  if (!host) throw new Error(say(req, t("endpoints_git_no_host")));
  const safe = editable.safeParse(path);
  if (!safe.success) throw new Error(say(req, t("endpoints_git_bad_path")));
  try {
    JSON.parse(text);
  } catch (e) {
    throw new Error(say(req, t("endpoints_git_bad_json", { problem: failed(e) })));
  }
  const [owner] = await findAll(req, "projects", { id: { equals: scalar(project) } });
  await host("write_text", { folder: scalar(owner?.folder), path: safe.data, text });
}

export const configFileWrite: At<CollectionConfig, ["hooks", "beforeChange", number]> = async ({
  data,
  originalDoc,
  req,
}) => {
  const before = (originalDoc ?? {}) as Row;
  if (
    req.context?.seed ||
    req.context?.fromDisk ||
    !originalDoc ||
    data.text === undefined ||
    data.text === before.text
  )
    return data;
  await write(req, before.project, scalar(before.path), scalar(data.text));
  return data;
};

export const messageWrite: At<CollectionConfig, ["hooks", "beforeChange", number]> = async ({
  data,
  originalDoc,
  req,
}) => {
  const before = (originalDoc ?? {}) as Row;
  if (req.context?.seed || req.context?.fromDisk || !originalDoc) return data;
  for (const locale of ["en", "ar"]) {
    if (data[locale] === undefined || data[locale] === before[locale]) continue;
    const path = `${scalar(before.catalog)}/${locale}.json`;
    const [file] = await findAll(req, "config-files", {
      project: { equals: scalar(before.project) },
      path: { equals: path },
    });
    const catalog = (file ? JSON.parse(scalar(file.text)) : {}) as Record<string, unknown>;
    catalog[scalar(before.key)] = scalar(data[locale]);
    const text = `${JSON.stringify(catalog, null, 2)}\n`;
    await write(req, before.project, path, text);
    if (file)
      await req.payload.update({
        collection: "config-files",
        id: scalar(file.id),
        data: { text },
        context: { seed: true },
      } as never);
  }
  return data;
};

export const editorsOnly: At<CollectionConfig, ["access", "update"]> = ({ req }) => !!req.user;

export const nobody: At<CollectionConfig, ["access", "create"]> = () => false;

const seen = new WeakMap<object, Map<string, Promise<string[]>>>();

function runningIn(req: PayloadRequest, folder: string): Promise<string[]> {
  const host = hostOf(req);
  if (!host || !folder) return Promise.resolve([]);
  let byFolder = seen.get(req);
  if (!byFolder) seen.set(req, (byFolder = new Map()));
  let found = byFolder.get(folder);
  if (!found) {
    found = host("running_scripts", { folder }).then(
      (answer) => runningScripts.parse(answer),
      () => [],
    );
    byFolder.set(folder, found);
  }
  return found;
}

export const projectRunning: At<CollectionConfig, ["hooks", "afterRead", number]> = async ({ doc, req }) => {
  const row = doc as Row;
  const running = await runningIn(req, scalar(row.folder));
  const on = (field: string) => !!scalar(row[field]) && running.includes(scalar(row[field]));
  return { ...row, devRunning: on("devScript"), desktopRunning: on("desktopScript"), building: on("buildScript") };
};

export const scriptRunning: At<CollectionConfig, ["hooks", "afterRead", number]> = async ({ doc, req }) => {
  const row = doc as Row;
  const project = row.project as Row | string | undefined;
  const id = typeof project === "object" && project ? scalar(project.id) : scalar(project);
  const [owner] = await findAll(req, "projects", { id: { equals: id } });
  const running = await runningIn(req, scalar(owner?.folder));
  return { ...row, running: running.includes(scalar(row.name)) };
};
