import type { Endpoint, PayloadRequest } from "payload";
import { findAll, hostOf, refuse, reply } from "saastemlycrm-design-system/payload";
import type { At } from "saastemlycrm-design-system/contracts";
import { scalar } from "../../lib/collections.ts";
import { t } from "../../lib/i18n.ts";
import { slug } from "../../transformers/files.ts";
import {
  gateLine,
  gitState,
  runningScripts,
  texts as textList,
  toolResult,
  version,
  type GitState,
} from "../../validators/git.ts";
import { say, syncRows, type Row } from "./scan.ts";
import { syncEditors } from "../collections/editors.ts";
import { messageRows } from "../../transformers/catalogs.ts";

type Host = NonNullable<ReturnType<typeof hostOf>>;

interface Ready {
  host: Host;
  project: Row;
  id: string;
  name: string;
  folder: string;
}

const bodyOf = async (req: PayloadRequest): Promise<Record<string, unknown>> => {
  try {
    return ((await req.json?.()) ?? {}) as Record<string, unknown>;
  } catch {
    return {};
  }
};

async function ready(req: PayloadRequest): Promise<Ready | Response> {
  if (!req.user) return refuse(say(req, t("endpoints_git_signed_out")), 401);
  const host = hostOf(req);
  if (!host) return refuse(say(req, t("endpoints_git_no_host")), 400);
  const id = scalar(req.routeParams?.id);
  const [project] = await findAll(req, "projects", { id: { equals: id } });
  if (!project) return refuse(say(req, t("endpoints_git_no_project", { id })), 404);
  const name = scalar(project.name);
  const folder = scalar(project.folder);
  if (!folder) return refuse(say(req, t("endpoints_git_no_folder", { name })), 400);
  return { host, project, id, name, folder };
}

const RANK: Record<string, number> = { dev: 0, live: 1, build: 2, publish: 3 };

const byDefault = (name: string) => /^[^:]+:(dev|live|publish)$/.test(name) || name === "desktop:build";

export const scriptsOf = (id: string, text: string | undefined) => {
  let pkg: { scripts?: Record<string, unknown>; omnisaas?: { quick?: unknown } } = {};
  try {
    pkg = JSON.parse(text ?? "{}") as typeof pkg;
  } catch {
    pkg = {};
  }
  const names = Object.entries(pkg.scripts ?? {})
    .filter(([, command]) => typeof command === "string")
    .map(([name, command]) => ({ name, command: command as string }));
  const chosen = Array.isArray(pkg.omnisaas?.quick)
    ? pkg.omnisaas.quick.map(String)
    : names
        .map((s) => s.name)
        .filter(byDefault)
        .map((name, order) => ({ name, order, rank: RANK[name.split(":").at(-1)!] ?? 4 }))
        .sort((x, y) => x.rank - y.rank || x.order - y.order)
        .map((s) => s.name);
  return names.map(({ name, command }) => ({
    id: `${id}--${slug.parse(name)}`,
    project: id,
    name,
    command,
    quick: chosen.includes(name),
    position: chosen.includes(name) ? chosen.indexOf(name) : chosen.length,
  }));
};

export const workerState = (ok: boolean, output: string) =>
  ok ? "live" : output.includes("[code: 10007]") ? "missing" : "unknown";

async function checkWorker(req: PayloadRequest, at: Ready, scripts: { name: string; quick: boolean }[]) {
  if (!scripts.some((s) => s.quick && s.name === "cf:publish")) return;
  const state = await at
    .host("run_tool", { folder: at.folder, tool: { kind: "workerStatus" } })
    .then((answer) => toolResult.parse(answer))
    .then(
      (result) => workerState(result.ok, result.output),
      () => "unknown",
    );
  await req.payload.update({ collection: "projects", id: at.id, data: { cfWorker: state } } as never);
}

const failed = (e: unknown) => (e instanceof Error ? e.message : String(e));

export async function refresh(req: PayloadRequest, at: Ready): Promise<GitState> {
  const { host, id, folder } = at;
  const state = gitState.parse(await host("git_state", { folder }));
  const count = (area: string) => state.changes.filter((c) => c.area === area).length;
  await req.payload.update({
    collection: "projects",
    id,
    data: {
      branch: state.branch ?? "",
      upstream: state.upstream ?? "",
      ahead: state.ahead,
      behind: state.behind,
      head: state.head ? `${state.head.sha.slice(0, 7)} ${state.head.subject}` : "",
      staged: count("staged"),
      unstaged: count("unstaged"),
      untracked: count("untracked"),
      stashCount: state.stashes.length,
    },
  } as never);
  await syncRows(
    req,
    "changes",
    id,
    state.changes.map((c) => ({ id: `${id}--${c.area}--${slug.parse(c.path)}`, project: id, ...c })),
  );
  await syncRows(
    req,
    "branches",
    id,
    state.branches.map((b) => ({
      id: `${id}--${slug.parse(b.name)}`,
      project: id,
      name: b.name,
      current: b.current,
      remote: b.remote,
      upstream: b.upstream ?? "",
    })),
  );
  await syncRows(
    req,
    "stashes",
    id,
    state.stashes.map((s) => ({ id: `${id}--stash-${s.index}`, project: id, index: s.index, message: s.message })),
  );
  return state;
}

export async function readFiles(req: PayloadRequest, ready: Ready): Promise<number> {
  const { host, id, folder } = ready;
  const found = textList.parse(await host("read_texts", { folder }));
  await syncRows(req, "i18n-messages", id, messageRows.parse({ project: id, texts: found }));
  await syncEditors(req, id, found);
  const scripts = scriptsOf(id, found.find((f) => f.path === "package.json")?.text);
  await syncRows(req, "scripts", id, scripts);
  await checkWorker(req, ready, scripts);
  return syncRows(
    req,
    "config-files",
    id,
    found.map((f) => ({
      id: `${id}--${slug.parse(f.path)}`,
      project: id,
      path: f.path,
      area: f.path.split("/")[0]!.replace(/\.json$/, ""),
      text: f.text,
    })),
  );
}

const summary = (req: PayloadRequest, name: string, s: GitState) =>
  say(
    req,
    t("endpoints_git_refreshed", {
      name,
      branch: s.branch ?? "",
      staged: s.changes.filter((c) => c.area === "staged").length,
      unstaged: s.changes.filter((c) => c.area === "unstaged").length,
      untracked: s.changes.filter((c) => c.area === "untracked").length,
      ahead: s.ahead,
      behind: s.behind,
    }),
  );

export const refreshProject: At<Endpoint, ["handler"]> = async (req) => {
  const at = await ready(req);
  if (at instanceof Response) return at;
  try {
    await readFiles(req, at);
    return reply({ message: summary(req, at.name, await refresh(req, at)) });
  } catch (e) {
    return refuse(failed(e), 400);
  }
};

async function runTool(at: Ready, tool: Record<string, unknown>) {
  return toolResult.parse(await at.host("run_tool", { folder: at.folder, tool }));
}

async function checks(req: PayloadRequest, at: Ready) {
  const result = await runTool(at, { kind: "checks" });
  await req.payload.update({
    collection: "projects",
    id: at.id,
    data: { checks: result.ok ? "passed" : "failed", checksAt: new Date().toISOString(), checksOutput: result.output },
  } as never);
  return result.ok;
}

export const runChecks: At<Endpoint, ["handler"]> = async (req) => {
  const at = await ready(req);
  if (at instanceof Response) return at;
  try {
    const ok = await checks(req, at);
    return reply({ message: say(req, t(ok ? "endpoints_git_checks_passed" : "endpoints_git_checks_failed_only")) });
  } catch (e) {
    return refuse(failed(e), 400);
  }
};

async function gate(req: PayloadRequest, at: Ready) {
  const result = await runTool(at, { kind: "gate" });
  const problems = result.output
    .split("\n")
    .map((line) => gateLine.parse(line))
    .filter((p) => p !== null);
  await syncRows(
    req,
    "readiness",
    at.id,
    problems.map((p) => ({ id: `${at.id}--${slug.parse(`${p.kind} ${p.item}`)}`, project: at.id, ...p })),
  );
  await req.payload.update({
    collection: "projects",
    id: at.id,
    data: { gate: result.ok ? "ready" : "blocked" },
  } as never);
  return { ok: result.ok, problems: problems.length };
}

export const checkGate: At<Endpoint, ["handler"]> = async (req) => {
  const at = await ready(req);
  if (at instanceof Response) return at;
  try {
    const { ok, problems } = await gate(req, at);
    return reply({
      message: say(req, ok ? t("endpoints_git_gate_ready") : t("endpoints_git_gate_blocked", { count: problems })),
    });
  } catch (e) {
    return refuse(failed(e), 400);
  }
};

export const signOff: At<Endpoint, ["handler"]> = async (req) => {
  const at = await ready(req);
  if (at instanceof Response) return at;
  const body = await bodyOf(req);
  const ids = Array.isArray(body.ids)
    ? body.ids.map(String)
    : (await findAll(req, "readiness", { project: { equals: at.id } }))
        .filter((r) => r.kind !== "untested move")
        .map((r) => scalar(r.item));
  const by = scalar((req.user as Row).name) || scalar((req.user as Row).email);
  try {
    const result = await runTool(at, { kind: "signOff", ids, by });
    if (!result.ok) return refuse(result.output, 400);
    await gate(req, at);
    await readFiles(req, at);
    await refresh(req, at);
    return reply({ message: say(req, t("endpoints_git_signed", { count: ids.length, by })) });
  } catch (e) {
    return refuse(failed(e), 400);
  }
};

const ACTIONS = [
  "stage",
  "unstage",
  "commit",
  "push",
  "pull",
  "fetch",
  "stash",
  "stashApply",
  "stashDrop",
  "switch",
  "createBranch",
];

export const gitAction: At<Endpoint, ["handler"]> = async (req) => {
  const at = await ready(req);
  if (at instanceof Response) return at;
  const kind = scalar(req.routeParams?.action);
  if (!ACTIONS.includes(kind)) return refuse(say(req, t("endpoints_git_unknown_action", { action: kind })), 400);
  const body = await bodyOf(req);
  try {
    if (kind === "commit") {
      const before = gitState.parse(await at.host("git_state", { folder: at.folder }));
      const staged = before.changes.filter((c) => c.area === "staged").length;
      if (!staged) return refuse(say(req, t("endpoints_git_nothing_staged")), 400);
      if (!(await checks(req, at))) return refuse(say(req, t("endpoints_git_checks_failed")), 400);
      await at.host("git_do", { folder: at.folder, action: { kind, message: scalar(body.message) } });
      const after = await refresh(req, at);
      return reply({
        message: say(req, t("endpoints_git_committed", { count: staged, branch: after.branch ?? "" })),
      });
    }
    const action: Record<string, unknown> = { kind };
    if (kind === "stage" || kind === "unstage") action.paths = [body.paths].flat().map(String);
    if (kind === "stash") action.message = scalar(body.message);
    if (kind === "stashApply" || kind === "stashDrop") action.index = Number(body.index);
    if (kind === "switch" || kind === "createBranch") action.branch = scalar(body.branch);
    await at.host("git_do", { folder: at.folder, action });
    return reply({ message: summary(req, at.name, await refresh(req, at)) });
  } catch (e) {
    return refuse(failed(e), 400);
  }
};

export const release: At<Endpoint, ["handler"]> = async (req) => {
  const at = await ready(req);
  if (at instanceof Response) return at;
  const wanted = version.safeParse((await bodyOf(req)).version);
  if (!wanted.success) return refuse(say(req, t("endpoints_git_bad_version")), 400);
  try {
    const state = await refresh(req, at);
    if (state.changes.length) return refuse(say(req, t("endpoints_git_release_dirty")), 400);
    if (state.ahead || state.behind || !state.upstream)
      return refuse(say(req, t("endpoints_git_release_unsynced")), 400);
    const { ok, problems } = await gate(req, at);
    if (!ok) return refuse(say(req, t("endpoints_git_gate_blocked", { count: problems })), 400);
    await at.host("git_do", { folder: at.folder, action: { kind: "tag", name: `v${wanted.data}` } });
    await req.payload.update({ collection: "projects", id: at.id, data: { released: `v${wanted.data}` } } as never);
    return reply({ message: say(req, t("endpoints_git_released", { name: at.name, version: wanted.data })) });
  } catch (e) {
    return refuse(failed(e), 400);
  }
};

export const runScript: At<Endpoint, ["handler"]> = async (req) => {
  const at = await ready(req);
  if (at instanceof Response) return at;
  const script = scalar((await bodyOf(req)).script);
  const [known] = await findAll(req, "scripts", { project: { equals: at.id }, name: { equals: script } });
  if (!known) return refuse(say(req, t("endpoints_git_no_script", { name: at.name, script })), 400);
  try {
    await at.host("run_script", { folder: at.folder, script });
    return reply({ message: say(req, t("endpoints_git_started", { name: at.name, script })) });
  } catch (e) {
    return refuse(failed(e), 400);
  }
};

export const stopScript: At<Endpoint, ["handler"]> = async (req) => {
  const at = await ready(req);
  if (at instanceof Response) return at;
  const script = scalar((await bodyOf(req)).script);
  const running = runningScripts.parse(await at.host("running_scripts", { folder: at.folder }));
  if (!running.includes(script))
    return refuse(say(req, t("endpoints_git_not_running", { name: at.name, script })), 400);
  try {
    await at.host("stop_script", { folder: at.folder, script });
    return reply({ message: say(req, t("endpoints_git_stopped", { name: at.name, script })) });
  } catch (e) {
    return refuse(failed(e), 400);
  }
};

export const appAction: At<Endpoint, ["handler"]> = async (req) => {
  const at = await ready(req);
  if (at instanceof Response) return at;
  const verb = scalar(req.routeParams?.do);
  if (verb !== "start" && verb !== "quit")
    return refuse(say(req, t("endpoints_git_unknown_action", { action: verb })), 400);
  try {
    await at.host(verb === "start" ? "start_app" : "quit_app", { folder: at.folder });
    return reply({
      message: say(
        req,
        t(verb === "start" ? "endpoints_git_app_started" : "endpoints_git_app_quit", { name: at.name }),
      ),
    });
  } catch (e) {
    return refuse(failed(e), 400);
  }
};
