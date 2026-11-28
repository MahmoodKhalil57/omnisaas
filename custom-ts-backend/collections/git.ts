import type { CollectionConfig, PayloadRequest } from "payload";
import { findAll, hostOf } from "saastemlycrm-design-system/payload";
import type { At } from "saastemlycrm-design-system/contracts";
import { scalar } from "../../lib/collections.ts";
import { t } from "../../lib/i18n.ts";
import { appState, editable, runningScripts } from "../../validators/git.ts";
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

const plain = (req: PayloadRequest, collection: string, where: Record<string, unknown>) =>
  req.payload
    .find({ collection, where, pagination: false, depth: 0, context: { plain: true } } as never)
    .then((r) => (r as unknown as { docs: Row[] }).docs);

const idOf = (value: unknown) => (typeof value === "object" && value ? scalar((value as Row).id) : scalar(value));

function labelOf(req: PayloadRequest, script: string, kind: string) {
  const [target = script, verb = ""] = script.split(":");
  const name = script.replace(/:/g, " ");
  if (verb === "live")
    return say(
      req,
      t(kind === "stop" ? "collections_projects_quick_live_stop" : "collections_projects_quick_live_start"),
    );
  if (kind === "start") return say(req, t("collections_projects_quick_start", { name }));
  if (kind === "stop") return say(req, t("collections_projects_quick_stop", { name }));
  if (verb === "build") return say(req, t("collections_projects_quick_build", { target }));
  if (verb === "publish") return say(req, t("collections_projects_quick_publish", { target }));
  return say(req, t("collections_projects_quick_run", { name }));
}

function blockOf(req: PayloadRequest, script: string, worker: string) {
  if (script !== "cf:publish" || worker === "live") return "";
  return say(
    req,
    t(worker === "missing" ? "collections_projects_quick_worker_missing" : "collections_projects_quick_worker_unknown"),
  );
}

const apps = new WeakMap<object, Map<string, Promise<{ installed: boolean; running: boolean }>>>();

function appIn(req: PayloadRequest, folder: string) {
  const host = hostOf(req);
  const none = { installed: false, running: false };
  if (!host || !folder) return Promise.resolve(none);
  let byFolder = apps.get(req);
  if (!byFolder) apps.set(req, (byFolder = new Map()));
  let found = byFolder.get(folder);
  if (!found) {
    found = host("app_state", { folder }).then(
      (answer) => appState.parse(answer),
      () => none,
    );
    byFolder.set(folder, found);
  }
  return found;
}

async function appItem(req: PayloadRequest, row: Row) {
  const built = await plain(req, "scripts", {
    project: { equals: scalar(row.id) },
    name: { equals: "desktop:build" },
  });
  if (!built.length) return [];
  const app = await appIn(req, scalar(row.folder));
  const kind = app.running ? "app-quit" : "app-start";
  const reason = app.installed ? "" : say(req, t("collections_projects_quick_app_not_built"));
  return [
    {
      script: "",
      kind,
      label: say(req, t(app.running ? "collections_projects_quick_app_quit" : "collections_projects_quick_app_start")),
      blocked: !!reason,
      reason,
    },
  ];
}

export const projectQuick: At<CollectionConfig, ["hooks", "afterRead", number]> = async ({ doc, req, context }) => {
  const row = doc as Row;
  if ((context as Row | undefined)?.plain) return row;
  const scripts = (await plain(req, "scripts", { project: { equals: scalar(row.id) }, quick: { equals: true } })).sort(
    (x, y) => Number(x.position) - Number(y.position),
  );
  const running = await runningIn(req, scalar(row.folder));
  const quick = scripts.map((s) => {
    const script = scalar(s.name);
    const on = running.includes(script);
    const verb = script.split(":").at(-1);
    const kind = on
      ? "stop"
      : verb === "dev" || verb === "live"
        ? "start"
        : verb === "build" || verb === "publish"
          ? verb
          : "run";
    const reason = on ? "" : blockOf(req, script, scalar(row.cfWorker));
    return { script, kind, label: labelOf(req, script, kind), blocked: !!reason, reason };
  });
  const after = quick.findIndex((q) => q.script === "desktop:build") + 1 || quick.length;
  quick.splice(after, 0, ...(await appItem(req, row)));
  return { ...row, quick };
};

export const scriptRunning: At<CollectionConfig, ["hooks", "afterRead", number]> = async ({ doc, req, context }) => {
  const row = doc as Row;
  if ((context as Row | undefined)?.plain) return row;
  const [owner] = await plain(req, "projects", { id: { equals: idOf(row.project) } });
  const running = await runningIn(req, scalar(owner?.folder));
  return { ...row, running: running.includes(scalar(row.name)) };
};
