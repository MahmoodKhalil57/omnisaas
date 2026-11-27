import { Then, When, type BusinessWorld } from "test-runner/steps";
import { expect } from "vite-plus/test";

type Row = Record<string, unknown>;

export const find = async (world: BusinessWorld, collection: string, where: Row) =>
  (
    (await world.backend.engine.find({ collection, where, pagination: false, depth: 0, locale: "en" } as never)) as {
      docs: Row[];
    }
  ).docs;

export async function projectNamed(world: BusinessWorld, name: string) {
  const [project] = await find(world, "projects", { name: { equals: name } });
  if (!project) throw new Error(`There is no project "${name}".`);
  return project;
}

When(
  "I connect {string} from {string} at {string}",
  (world: BusinessWorld, name: string, repo: string, siteUrl: string) =>
    world.send("POST", "/projects", { name, repo, siteUrl }),
);

Then("{string} has the file {string}", async (world: BusinessWorld, projectName: string, path: string) => {
  const project = await projectNamed(world, projectName);
  const [file] = await find(world, "site-files", { project: { equals: project.id }, path: { equals: path } });
  expect(file, `${projectName} has no file "${path}"`).toBeTruthy();
});

Then("the form shows {string}", (world: BusinessWorld, message: string) => {
  expect(world.reply?.status).toBe(400);
  const body = world.reply?.body as { errors?: { data?: { errors?: { message?: string }[] } }[] } | null;
  expect((body?.errors?.[0]?.data?.errors ?? []).map((e) => e.message)).toContain(message);
});
