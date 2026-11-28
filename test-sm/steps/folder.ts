import { fromGherkin } from "test-runner/gherkin";
import { Given, Then, When, type BusinessWorld } from "test-runner/steps";
import { expect } from "vite-plus/test";
import type { LocalProject } from "../../validators/scan.ts";
import { find, projectNamed } from "./projects.ts";

const disks = new WeakMap<BusinessWorld, Map<string, LocalProject[]>>();

const disk = (world: BusinessWorld) => {
  let found = disks.get(world);
  if (!found) {
    const made = new Map<string, LocalProject[]>();
    disks.set(world, made);
    world.backend.host = async (command, args = {}) => {
      if (command === "scan_projects") return made.get(String(args.folder)) ?? [];
      const local = [...made.values()].flat().find((p) => p.folder === String(args.folder));
      if (local && command === "read_texts") return local.texts ?? [];
      if (local && command === "git_state")
        return {
          branch: local.branch,
          upstream: null,
          ahead: 0,
          behind: 0,
          head: null,
          changes: [],
          stashes: [],
          branches: [],
        };
      if (local && command === "running_scripts") return [];
      throw new Error(`No host command ${command}.`);
    };
    found = made;
  }
  return found;
};

const hold = (world: BusinessWorld, folder: string, project: LocalProject) => {
  const map = disk(world);
  map.set(folder, [...(map.get(folder) ?? []), project]);
};

const localProject = (world: BusinessWorld, name: string) => {
  const found = [...disk(world).values()].flat().find((p) => p.name === name);
  if (!found) throw new Error(`No folder called "${name}" was set up.`);
  return found;
};

const sizes = (list: string) =>
  list
    .split(",")
    .map((p) => p.trim())
    .filter(Boolean)
    .map((path, i) => ({ path, size: 100 + i }));

Given("my projects folder is {string}", async (world: BusinessWorld, folder: string) => {
  await world.backend.engine.updateGlobal({
    slug: "workspace",
    data: { projectsFolder: folder },
    context: { seed: true },
  } as never);
});

Given(
  "{string} holds {string} from {string} with the files {string}",
  (world: BusinessWorld, folder: string, name: string, remote: string, files: string) =>
    hold(world, folder, { folder: `${folder}\\${name}`, name, remote, branch: "main", files: sizes(files), texts: [] }),
);

Given("{string} holds {string} with no GitHub remote", (world: BusinessWorld, folder: string, name: string) =>
  hold(world, folder, { folder: `${folder}\\${name}`, name, remote: null, branch: null, files: [], texts: [] }),
);

Given(
  "the folder {string} has the test {string} written as:",
  (world: BusinessWorld, name: string, path: string, gherkin: string) => {
    const project = localProject(world, name);
    const machine = fromGherkin(String(gherkin), path.replace(/^(test|tour)-sm\//, "").replace(/\.json$/, ""));
    project.texts = [...(project.texts ?? []), { path, text: JSON.stringify(machine) }];
  },
);

Given("the folder {string} has {string} reading:", (world: BusinessWorld, name: string, path: string, text: string) => {
  const project = localProject(world, name);
  project.texts = [...(project.texts ?? []), { path, text: String(text) }];
});

When("I scan my projects folder", (world: BusinessWorld) => {
  disk(world);
  return world.send("POST", "/scan-projects");
});

When("I scan my projects folder in the browser", (world: BusinessWorld) => world.send("POST", "/scan-projects"));

Then("I am told this needs the desktop app", (world: BusinessWorld) => {
  expect(world.reply?.status).toBe(400);
  expect(world.message()).toBe("Scanning a folder works in the desktop app.");
});

Then("{string} no longer has the file {string}", async (world: BusinessWorld, projectName: string, path: string) => {
  const project = await projectNamed(world, projectName);
  expect(await find(world, "site-files", { project: { equals: project.id }, path: { equals: path } })).toEqual([]);
});

Then(
  "{string} has the message {string} reading {string} in English and {string} in Arabic",
  async (world: BusinessWorld, projectName: string, key: string, en: string, ar: string) => {
    const project = await projectNamed(world, projectName);
    const [row] = await find(world, "i18n-messages", { project: { equals: project.id }, key: { equals: key } });
    expect(row && { en: row.en, ar: row.ar }).toEqual({ en, ar });
  },
);

Then(
  "{string} has the {word} {string} with {int} scenario(s)",
  async (world: BusinessWorld, projectName: string, kind: string, feature: string, scenarios: number) => {
    const project = await projectNamed(world, projectName);
    const collection = kind === "tour" ? "tour-scripts" : "tests";
    const [row] = await find(world, collection, { project: { equals: project.id }, feature: { equals: feature } });
    expect(row?.scenarioCount).toBe(scenarios);
  },
);
