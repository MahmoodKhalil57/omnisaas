import { Given, personNamed, Then, When, type BusinessWorld } from "test-runner/steps";
import { expect } from "vite-plus/test";

type Row = Record<string, unknown>;

const find = async (world: BusinessWorld, collection: string, where: Row) =>
  (
    (await world.backend.engine.find({ collection, where, pagination: false, depth: 0, locale: "en" } as never)) as {
      docs: Row[];
    }
  ).docs;

async function projectNamed(world: BusinessWorld, name: string) {
  const [project] = await find(world, "projects", { name: { equals: name } });
  if (!project) throw new Error(`There is no project "${name}".`);
  return project;
}

async function fileIn(world: BusinessWorld, path: string, projectName: string) {
  const project = await projectNamed(world, projectName);
  const [file] = await find(world, "site-files", { project: { equals: project.id }, path: { equals: path } });
  if (!file) throw new Error(`${projectName} has no file "${path}".`);
  return { project, file };
}

async function anyChange(world: BusinessWorld, path: string, projectName: string) {
  const { file } = await fileIn(world, path, projectName);
  const [change] = await find(world, "changes", { replaces: { equals: file.id } });
  if (!change) throw new Error(`${path} in ${projectName} has no change.`);
  return change;
}

const TYPES: Record<string, string> = { photo: "image/jpeg", file: "application/pdf" };

const replace = async (
  world: BusinessWorld,
  path: string,
  projectName: string,
  kind: string,
  name: string,
  note?: string,
) => {
  const { file } = await fileIn(world, path, projectName);
  const form = new FormData();
  form.set("file", new File([new Uint8Array([1, 2, 3, 4])], name, { type: TYPES[kind]! }));
  form.set("_payload", JSON.stringify({ replaces: file.id, ...(note ? { note } : {}) }));
  return world.send("POST", "/changes", form);
};

When(
  "I connect {string} from {string} at {string}",
  (world: BusinessWorld, name: string, repo: string, siteUrl: string) =>
    world.send("POST", "/projects", { name, repo, siteUrl }),
);

Given(
  "I replace {string} in {string} with the {word} {string}",
  (world: BusinessWorld, path: string, project: string, kind: string, name: string) =>
    replace(world, path, project, kind, name),
);

When(
  "I replace {string} in {string} with the {word} {string} noting {string}",
  (world: BusinessWorld, path: string, project: string, kind: string, name: string, note: string) =>
    replace(world, path, project, kind, name, note),
);

When(
  "I change the note of {string} in {string} to {string}",
  async (world: BusinessWorld, path: string, project: string, note: string) => {
    const change = await anyChange(world, path, project);
    return world.send("PATCH", `/changes/${String(change.id)}`, { note });
  },
);

Then("{string} has the file {string}", async (world: BusinessWorld, project: string, path: string) => {
  await fileIn(world, path, project);
});

Then("{string} in {string} is still the original", async (world: BusinessWorld, path: string, projectName: string) => {
  const { project, file } = await fileIn(world, path, projectName);
  expect(file.liveUrl).toBe(`${String(project.siteUrl)}${path.replace(/^public\//, "")}`);
});

Then(
  "{string} on {string} now shows {string}",
  async (world: BusinessWorld, path: string, project: string, name: string) => {
    const { file } = await fileIn(world, path, project);
    expect(String(file.liveUrl)).toMatch(new RegExp(`/${name.replace(/\./g, "\\.")}$`));
  },
);

Then("{string} is told {string}", async (world: BusinessWorld, who: string, title: string) => {
  const notes = await find(world, "notifications", { user: { equals: personNamed(who).id } });
  expect(notes.map((n) => String(n.title))).toContain(title);
});

Then("{string} is not told {string}", async (world: BusinessWorld, who: string, title: string) => {
  const notes = await find(world, "notifications", { user: { equals: personNamed(who).id } });
  expect(notes.map((n) => String(n.title))).not.toContain(title);
});

Then("the form shows {string}", (world: BusinessWorld, message: string) => {
  expect(world.reply?.status).toBe(400);
  const body = world.reply?.body as { errors?: { data?: { errors?: { message?: string }[] } }[] } | null;
  expect((body?.errors?.[0]?.data?.errors ?? []).map((e) => e.message)).toContain(message);
});
