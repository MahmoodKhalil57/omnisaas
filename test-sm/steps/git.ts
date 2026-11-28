import { Given, Then, When, type BusinessWorld } from "test-runner/steps";
import { expect } from "vite-plus/test";
import type { GitState } from "../../validators/git.ts";
import { find, projectNamed } from "./projects.ts";

interface Repo extends GitState {
  files: Map<string, string>;
  checks: boolean;
  gate: string[];
  commits: string[];
  tags: string[];
  signed: string[];
  ran: string[];
  running: string[];
  worker: boolean;
  app: { installed: boolean; running: boolean };
}

const repos = new WeakMap<BusinessWorld, Map<string, Repo>>();

const reposOf = (world: BusinessWorld) => {
  let found = repos.get(world);
  if (!found) {
    const made = new Map<string, Repo>();
    repos.set(world, made);
    world.backend.host = (command, args = {}) => answer(made, command, args as Record<string, unknown>);
    found = made;
  }
  return found;
};

export const repoOf = (world: BusinessWorld, name: string) => {
  const repo = reposOf(world).get(name);
  if (!repo) throw new Error(`"${name}" isn't checked out.`);
  return repo;
};

const state = ({
  files: _files,
  checks: _checks,
  gate: _gate,
  commits: _commits,
  tags: _tags,
  signed: _signed,
  ran: _ran,
  running: _running,
  worker: _worker,
  app: _app,
  ...git
}: Repo) => structuredClone(git);

async function answer(made: Map<string, Repo>, command: string, args: Record<string, unknown>): Promise<unknown> {
  const repo = made.get(nameOf(String(args.folder)) ?? "");
  if (!repo) throw new Error(`No checkout at ${String(args.folder)}.`);
  if (command === "git_state") return state(repo);
  if (command === "read_texts") return [...repo.files].map(([path, text]) => ({ path, text }));
  if (command === "write_text") {
    repo.files.set(String(args.path), String(args.text));
    return null;
  }
  if (command === "run_tool") {
    const tool = args.tool as { kind: string };
    if (tool.kind === "checks") return { ok: repo.checks, output: repo.checks ? "all passed" : "1 failed" };
    if (tool.kind === "gate") return { ok: !repo.gate.length, output: repo.gate.join("\n") };
    if (tool.kind === "workerStatus")
      return repo.worker
        ? { ok: true, output: "Current deployment" }
        : { ok: false, output: "This Worker does not exist on your account. [code: 10007]" };
    if (tool.kind === "signOff") {
      const signOff = tool as unknown as { ids: string[]; by: string };
      repo.signed.push(...signOff.ids.map((id) => `${id} by ${signOff.by}`));
      repo.gate = repo.gate.filter((line) => !signOff.ids.some((id) => line.endsWith(id)));
    }
    return { ok: true, output: "" };
  }
  if (command === "run_script") {
    repo.ran.push(String(args.script));
    repo.running.push(String(args.script));
    return null;
  }
  if (command === "stop_script") {
    repo.running = repo.running.filter((s) => s !== String(args.script));
    return null;
  }
  if (command === "running_scripts") return [...repo.running];
  if (command === "app_state") return { ...repo.app };
  if (command === "start_app") {
    if (!repo.app.installed) throw new Error("Build the desktop app first.");
    repo.app.running = true;
    return null;
  }
  if (command === "quit_app") {
    repo.app.running = false;
    return null;
  }
  if (command === "git_do") {
    const action = args.action as { kind: string; paths?: string[]; message?: string; name?: string };
    if (action.kind === "stage")
      for (const c of repo.changes) if (action.paths?.includes(c.path) && c.area !== "staged") c.area = "staged";
    if (action.kind === "commit") {
      repo.commits.push(action.message ?? "");
      repo.changes = repo.changes.filter((c) => c.area !== "staged");
      repo.ahead++;
    }
    if (action.kind === "tag") repo.tags.push(action.name ?? "");
    if (action.kind === "stash") {
      repo.stashes.unshift({ index: 0, message: action.message ?? "" });
      repo.stashes.forEach((s, i) => (s.index = i));
      repo.changes = [];
    }
    return { output: "" };
  }
  throw new Error(`No host command ${command}.`);
}

const FOLDERS = new Map<string, string>();
const nameOf = (folder: string) => FOLDERS.get(folder);

Given(
  "{string} is checked out in {string} on {string} tracking {string}",
  async (world: BusinessWorld, name: string, folder: string, branch: string, upstream: string) => {
    FOLDERS.set(folder, name);
    reposOf(world).set(name, {
      branch,
      upstream,
      ahead: 0,
      behind: 0,
      head: { sha: "0123456789abcdef", subject: "Start" },
      changes: [],
      stashes: [],
      branches: [{ name: branch, current: true, remote: false, upstream }],
      files: new Map(),
      checks: true,
      gate: [],
      commits: [],
      tags: [],
      signed: [],
      ran: [],
      running: [],
      worker: true,
      app: { installed: false, running: false },
    });
    await world.backend.engine.create({
      collection: "projects",
      data: {
        id: name,
        name,
        repo: `layla/${name}`,
        branch,
        siteUrl: `https://layla.github.io/${name}/`,
        folder,
      },
      context: { seed: true },
    } as never);
  },
);

const change = (world: BusinessWorld, name: string, path: string, area: "staged" | "unstaged" | "untracked") =>
  repoOf(world, name).changes.push({ path, area, status: area === "untracked" ? "?" : "M" });

Given(
  "{string} has {string} staged, {string} changed and {string} new",
  (world: BusinessWorld, name: string, staged: string, changed: string, added: string) => {
    change(world, name, staged, "staged");
    change(world, name, changed, "unstaged");
    change(world, name, added, "untracked");
  },
);

Given("{string} has {string} staged", (world: BusinessWorld, name: string, path: string) =>
  change(world, name, path, "staged"),
);
Given("{string} has {string} changed", (world: BusinessWorld, name: string, path: string) =>
  change(world, name, path, "unstaged"),
);
Given("{string} has {string} new", (world: BusinessWorld, name: string, path: string) =>
  change(world, name, path, "untracked"),
);

Given("{string} is {int} commit(s) ahead of origin", (world: BusinessWorld, name: string, ahead: number) => {
  repoOf(world, name).ahead = ahead;
});

Given("the checks for {string} fail", (world: BusinessWorld, name: string) => {
  repoOf(world, name).checks = false;
});

Given("the release gate for {string} reports {string}", (world: BusinessWorld, name: string, line: string) => {
  repoOf(world, name).gate.push(line);
});

Given(
  "the folder {string} has the file {string} reading {string}",
  (world: BusinessWorld, name: string, path: string, text: string) => {
    repoOf(world, name).files.set(path, text);
  },
);

When("I refresh {string}", (world: BusinessWorld, name: string) => world.send("POST", `/git/${name}/refresh`));

When("I stage {string} in {string}", (world: BusinessWorld, path: string, name: string) =>
  world.send("POST", `/git/${name}/do/stage`, { paths: [path] }),
);

When("I commit {string} with {string}", (world: BusinessWorld, name: string, message: string) =>
  world.send("POST", `/git/${name}/do/commit`, { message }),
);

When("I release {string} as {string}", (world: BusinessWorld, name: string, version: string) =>
  world.send("POST", `/git/${name}/release`, { version }),
);

When(
  "I change {string} in {string} to {string}",
  async (world: BusinessWorld, path: string, name: string, text: string) => {
    const [file] = await find(world, "config-files", { project: { equals: name }, path: { equals: path } });
    if (!file) throw new Error(`"${name}" has no config file ${path}.`);
    return world.send("PATCH", `/config-files/${String(file.id)}`, { text });
  },
);

Then("{string} lists {string} as {string}", async (world: BusinessWorld, name: string, path: string, area: string) => {
  const project = await projectNamed(world, name);
  const rows = await find(world, "changes", { project: { equals: project.id }, path: { equals: path } });
  expect(rows.map((r) => r.area)).toEqual([area]);
});

Then("{string} has no commits from OmniSaaS", (world: BusinessWorld, name: string) => {
  expect(repoOf(world, name).commits).toEqual([]);
});

Then("{string} has the commit {string}", (world: BusinessWorld, name: string, message: string) => {
  expect(repoOf(world, name).commits).toContain(message);
});

Then("{string} has the release blocker {string}", async (world: BusinessWorld, name: string, item: string) => {
  const rows = await find(world, "readiness", { project: { equals: name }, item: { equals: item } });
  expect(rows).toHaveLength(1);
});

Then("{string} has no tags", (world: BusinessWorld, name: string) => {
  expect(repoOf(world, name).tags).toEqual([]);
});

Then("{string} has the tag {string}", (world: BusinessWorld, name: string, tag: string) => {
  expect(repoOf(world, name).tags).toContain(tag);
});

Then(
  "the folder {string} has {string} reading {string}",
  (world: BusinessWorld, name: string, path: string, text: string) => {
    expect(repoOf(world, name).files.get(path)).toBe(text);
  },
);

When("I stash {string} with {string}", (world: BusinessWorld, name: string, message: string) =>
  world.send("POST", `/git/${name}/do/stash`, { message }),
);

Given("I check the release of {string}", (world: BusinessWorld, name: string) =>
  world.send("POST", `/git/${name}/gate`),
);

When("I sign off everything in {string}", (world: BusinessWorld, name: string) =>
  world.send("POST", `/git/${name}/sign-off`),
);

Then("{string} has the stash {string}", async (world: BusinessWorld, name: string, message: string) => {
  const rows = await find(world, "stashes", { project: { equals: name }, message: { equals: message } });
  expect(rows).toHaveLength(1);
});

Then("{string} has no changes", async (world: BusinessWorld, name: string) => {
  expect(await find(world, "changes", { project: { equals: name } })).toEqual([]);
});

Then(
  "{string} was signed off by {string} for {string}",
  (world: BusinessWorld, name: string, by: string, item: string) => {
    expect(repoOf(world, name).signed).toContain(`${item} by ${by}`);
  },
);

When("I run the script {string} in {string}", (world: BusinessWorld, script: string, name: string) =>
  world.send("POST", `/git/${name}/run`, { script }),
);

Then("{string} ran {string} in a terminal", (world: BusinessWorld, name: string, script: string) => {
  expect(repoOf(world, name).ran).toEqual([script]);
});

Then("{string} ran no scripts", (world: BusinessWorld, name: string) => {
  expect(repoOf(world, name).ran).toEqual([]);
});

When("I stop the script {string} in {string}", (world: BusinessWorld, script: string, name: string) =>
  world.send("POST", `/git/${name}/stop`, { script }),
);

Then("{string} is running {string}", (world: BusinessWorld, name: string, script: string) => {
  expect(repoOf(world, name).running).toEqual([script]);
});

Then("{string} is running nothing", (world: BusinessWorld, name: string) => {
  expect(repoOf(world, name).running).toEqual([]);
});

Then("{string} has the quick buttons {string}", async (world: BusinessWorld, name: string, list: string) => {
  const project = await projectNamed(world, name);
  const read = await world.backend.send("GET", `/projects/${String(project.id)}?depth=0`, { as: world.person });
  const quick = ((read.body as { quick?: { label: string; blocked: boolean }[] }).quick ?? []).map(
    (q) => `${q.label}${q.blocked ? " (disabled)" : ""}`,
  );
  expect(quick.join(", ")).toBe(list);
});

Given("the Cloudflare Worker for {string} doesn't exist", (world: BusinessWorld, name: string) => {
  repoOf(world, name).worker = false;
});

Given("{string} is already running {string}", (world: BusinessWorld, name: string, script: string) => {
  repoOf(world, name).running.push(script);
});

Given("{string} has its desktop app installed", (world: BusinessWorld, name: string) => {
  repoOf(world, name).app.installed = true;
});

When("I start the desktop app of {string}", (world: BusinessWorld, name: string) =>
  world.send("POST", `/git/${name}/app/start`),
);

When("I quit the desktop app of {string}", (world: BusinessWorld, name: string) =>
  world.send("POST", `/git/${name}/app/quit`),
);

Then("the desktop app of {string} is running", (world: BusinessWorld, name: string) => {
  expect(repoOf(world, name).app.running).toBe(true);
});
