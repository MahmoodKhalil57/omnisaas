import { Given, Then, When, type BusinessWorld } from "test-runner/steps";
import { expect } from "vite-plus/test";
import type { LocalProject } from "../../src/endpoints/scan.ts";

type Row = Record<string, unknown>;

const disks = new WeakMap<BusinessWorld, Map<string, LocalProject[]>>();

const disk = (world: BusinessWorld) => {
  let found = disks.get(world);
  if (!found) {
    const made = new Map<string, LocalProject[]>();
    disks.set(world, made);
    world.backend.host = (command, args) =>
      command === "scan_projects"
        ? Promise.resolve(made.get(String(args?.folder)) ?? [])
        : Promise.reject(new Error(`No host command ${command}.`));
    found = made;
  }
  return found;
};

const hold = (world: BusinessWorld, folder: string, project: LocalProject) => {
  const map = disk(world);
  map.set(folder, [...(map.get(folder) ?? []), project]);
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
    hold(world, folder, { folder: `${folder}\\${name}`, name, remote, branch: "main", files: sizes(files) }),
);

Given("{string} holds {string} with no GitHub remote", (world: BusinessWorld, folder: string, name: string) =>
  hold(world, folder, { folder: `${folder}\\${name}`, name, remote: null, branch: null, files: [] }),
);

When("I scan my projects folder", (world: BusinessWorld) => {
  disk(world);
  return world.send("POST", "/scan-projects");
});

When("I scan my projects folder in the browser", (world: BusinessWorld) => world.send("POST", "/scan-projects"));

Then("I am told this needs the desktop app", (world: BusinessWorld) => {
  expect(world.reply?.status).toBe(501);
  expect(world.message()).toBe("Scanning a folder works in the desktop app.");
});

Then("{string} no longer has the file {string}", async (world: BusinessWorld, projectName: string, path: string) => {
  const engine = world.backend.engine;
  const [project] = (
    (await engine.find({ collection: "projects", where: { name: { equals: projectName } }, depth: 0 } as never)) as {
      docs: Row[];
    }
  ).docs;
  const found = (await engine.find({
    collection: "site-files",
    where: { project: { equals: project!.id }, path: { equals: path } },
    depth: 0,
  } as never)) as { docs: Row[] };
  expect(found.docs).toEqual([]);
});
