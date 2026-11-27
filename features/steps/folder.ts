import { Given, Then, When, type BusinessWorld } from "test-runner/steps";
import { expect } from "vite-plus/test";
import type { LocalProject } from "../../src/endpoints/scan.ts";

type Row = Record<string, unknown>;

interface Computer {
  folders: Map<string, LocalProject[]>;
  commits: { folder: string; path: string; message: string }[];
  pushFails?: string;
}

const computers = new WeakMap<BusinessWorld, Computer>();

const computer = (world: BusinessWorld): Computer => {
  let found = computers.get(world);
  if (!found) {
    const made: Computer = { folders: new Map(), commits: [] };
    computers.set(world, made);
    world.backend.host = async (command, args = {}) => {
      if (command === "scan_projects") return made.folders.get(String(args.folder)) ?? [];
      if (command === "replace_file") {
        if (made.pushFails) throw new Error(made.pushFails);
        made.commits.push({ folder: String(args.folder), path: String(args.path), message: String(args.message) });
        return { commit: `c${made.commits.length}` };
      }
      throw new Error(`No host command ${command}.`);
    };
    found = made;
  }
  return found;
};

const hold = (world: BusinessWorld, folder: string, project: LocalProject) => {
  const map = computer(world).folders;
  map.set(folder, [...(map.get(folder) ?? []), project]);
};

const sizes = (list: string) =>
  list
    .split(",")
    .map((p) => p.trim())
    .filter(Boolean)
    .map((path, i) => ({ path, size: 100 + i }));

Given("OmniSaaS runs on my computer", (world: BusinessWorld) => {
  computer(world);
});

Given("OmniSaaS can't reach this computer", (world: BusinessWorld) => {
  world.backend.host = undefined;
});

Given("pushing to GitHub fails with {string}", (world: BusinessWorld, message: string) => {
  computer(world).pushFails = message;
});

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
  computer(world);
  return world.send("POST", "/scan-projects");
});

When("I scan my projects folder in the browser", (world: BusinessWorld) => world.send("POST", "/scan-projects"));

Then("I am told this needs the desktop app", (world: BusinessWorld) => {
  expect(world.reply?.status).toBe(400);
  expect(world.message()).toBe("Scanning a folder works in the desktop app.");
});

Then(
  "{string} was committed to {string} as {string}",
  (world: BusinessWorld, path: string, folder: string, message: string) => {
    expect(computer(world).commits).toContainEqual({ folder, path, message });
  },
);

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
