import { readFileSync, readdirSync, statSync } from "node:fs";
import path from "node:path";
import { isDeepStrictEqual } from "node:util";
import { fromGherkin } from "test-runner/gherkin";
import { Given, Then, When, type BusinessWorld } from "test-runner/steps";
import { expect } from "vite-plus/test";
import { entriesOf, rowOf, valueOf, type Row } from "../../custom-ts-frontend/lenses.ts";
import { repoOf } from "./git.ts";
import { find } from "./projects.ts";

Given(
  "the folder {string} has the file {string} reading the test:",
  (world: BusinessWorld, name: string, file: string, gherkin: string) => {
    repoOf(world, name).files.set(file, JSON.stringify(fromGherkin(String(gherkin), file.replace(/\.json$/, ""))));
  },
);

const editorRow = async (world: BusinessWorld, collection: string, where: Record<string, unknown>) => {
  const [row] = await find(world, collection, where);
  if (!row) throw new Error(`No ${collection} record matches ${JSON.stringify(where)}.`);
  return row;
};

Then(
  "{string} has the collection {string} with the field {string} labelled by {string}",
  async (world: BusinessWorld, name: string, slug: string, field: string, key: string) => {
    const row = await editorRow(world, "data-collections", { project: { equals: name }, slug: { equals: slug } });
    const found = (row.fields as Row[]).find((f) => f.name === field);
    expect(found?.labelKey).toBe(key);
  },
);

When(
  "I label {string} in the collection {string} of {string} as {string} and {string}",
  async (world: BusinessWorld, field: string, slug: string, name: string, english: string, arabic: string) => {
    const row = await editorRow(world, "data-collections", { project: { equals: name }, slug: { equals: slug } });
    const fields = (row.fields as Row[]).map((f) => (f.name === field ? { ...f, label: english, labelAr: arabic } : f));
    return world.send("PATCH", `/data-collections/${String(row.id)}`, { fields });
  },
);

When(
  "I add the text field {string} labelled {string} and {string} to the collection {string} of {string}",
  async (world: BusinessWorld, field: string, english: string, arabic: string, slug: string, name: string) => {
    const row = await editorRow(world, "data-collections", { project: { equals: name }, slug: { equals: slug } });
    const fields = [
      ...(row.fields as Row[]),
      {
        blockType: "field",
        type: "text",
        name: field,
        path: String((row.fields as Row[]).length),
        label: english,
        labelAr: arabic,
        labelKey: "",
      },
    ];
    return world.send("PATCH", `/data-collections/${String(row.id)}`, { fields });
  },
);

Then(
  "the folder {string} has {string} with {string} reading {string}",
  (world: BusinessWorld, name: string, file: string, key: string, text: string) => {
    const words = JSON.parse(repoOf(world, name).files.get(file) ?? "{}") as Record<string, string>;
    expect(words[key]).toBe(text);
  },
);

When("I clear the first step of {string} in {string}", async (world: BusinessWorld, file: string, name: string) => {
  const row = await editorRow(world, "tests", { project: { equals: name }, file: { equals: file } });
  const scenarios = structuredClone(row.scenarios as Row[]);
  (scenarios[0]!.steps as Row[])[0]!.text = "";
  return world.send("PATCH", `/tests/${String(row.id)}`, { scenarios });
});

Then(
  "the folder {string} has {string} holding the label key {string}",
  (world: BusinessWorld, name: string, file: string, key: string) => {
    expect(repoOf(world, name).files.get(file)).toContain(`"$t": "${key}"`);
  },
);

When(
  "I write the test {string} of {string} as:",
  async (world: BusinessWorld, file: string, name: string, gherkin: string) => {
    const row = await editorRow(world, "tests", { project: { equals: name }, file: { equals: file } });
    const form = rowOf("test", fromGherkin(String(gherkin), file.replace(/\.json$/, "")) as never, (k) => k);
    return world.send("PATCH", `/tests/${String(row.id)}`, { scenarios: form.scenarios });
  },
);

Then(
  "the test {string} of {string} has {int} scenarios",
  async (world: BusinessWorld, file: string, name: string, scenarios: number) => {
    const row = await editorRow(world, "tests", { project: { equals: name }, file: { equals: file } });
    expect(row.scenarioCount).toBe(scenarios);
  },
);

Then(
  "the folder {string} has {string} as a test with {int} scenarios",
  (world: BusinessWorld, name: string, file: string, scenarios: number) => {
    const machine = JSON.parse(repoOf(world, name).files.get(file) ?? "{}") as {
      states?: Record<string, { meta?: { scenario?: unknown } }>;
    };
    expect(Object.values(machine.states ?? {}).filter((s) => s.meta?.scenario)).toHaveLength(scenarios);
  },
);

const DIRS = ["payloadcms-config-backend", "payloadcms-config-frontend", "business-sm", "test-sm", "tour-sm"];
const jsonFiles = (dir: string): string[] => {
  try {
    return readdirSync(dir).flatMap((f) => {
      const p = path.join(dir, f);
      return statSync(p).isDirectory() ? (f === "steps" ? [] : jsonFiles(p)) : p.endsWith(".json") ? [p] : [];
    });
  } catch {
    return [];
  }
};

Then(
  "every value in {string} and {string} opens in the editors and saves back unchanged",
  (_world: BusinessWorld, first: string, second: string) => {
    const roots = [first, second];
    const differs: string[] = [];
    let count = 0;
    for (const root of roots)
      for (const file of DIRS.flatMap((d) => jsonFiles(path.resolve(root, d)))) {
        const rel = path.relative(path.resolve(root), file).split(path.sep).join("/");
        const raw = readFileSync(file, "utf8");
        const parsed = JSON.parse(raw) as Record<string, unknown>;
        for (const e of entriesOf(rel, raw, (k) => k)) {
          count++;
          const back = valueOf(e.kind, JSON.parse(JSON.stringify(e.row)) as Row);
          if (!isDeepStrictEqual(back, e.name ? parsed[e.name] : parsed)) differs.push(`${root} ${rel}#${e.name}`);
        }
      }
    expect(count).toBeGreaterThan(300);
    expect(differs).toEqual([]);
  },
);
