import { existsSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import path from "node:path";
import { messageRows } from "./transformers/catalogs.ts";
import { KIND_COLLECTION, entriesOf, type Row } from "./custom-ts-frontend/lenses.ts";
import { siteFile, slug } from "./transformers/files.ts";
import type { Text } from "./validators/scan.ts";

const here = import.meta.dirname;
const seed = (name: string) => path.join(here, "mock-seed", name);
const projects = JSON.parse(readFileSync(seed("projects.json"), "utf8")) as { id: string; siteUrl: string }[];
const roots: Record<string, string> = {
  goldensea: path.join(here, "../goldensea"),
  omnisaas: here,
};
const walk = (dir: string): string[] =>
  existsSync(dir)
    ? readdirSync(dir)
        .sort()
        .flatMap((name) => {
          const p = path.join(dir, name);
          return statSync(p).isDirectory() ? (name === "node_modules" ? [] : walk(p)) : [p];
        })
    : [];
const rel = (root: string, file: string) => path.relative(root, file).split(path.sep).join("/");

const rootOf = (id: string) => {
  const root = roots[id];
  if (!root) throw new Error(`seed-files.ts doesn't know where ${id} lives.`);
  return root;
};

const files = projects.flatMap((project) => {
  const root = rootOf(project.id);
  return walk(path.join(root, "public")).map((file) =>
    siteFile.parse({ project, path: rel(root, file), size: statSync(file).size }),
  );
});

const textsOf = (root: string): Text[] => [
  ...walk(path.join(root, "messages"))
    .filter((f) => f.endsWith(".json"))
    .map((f) => ({ path: rel(root, f), text: readFileSync(f, "utf8") })),
  ...["payloadcms-config-backend", "payloadcms-config-frontend", "business-sm", "test-sm", "tour-sm"].flatMap((dir) =>
    walk(path.join(root, dir))
      .filter((f) => f.endsWith(".json"))
      .map((f) => ({ path: rel(root, f), text: readFileSync(f, "utf8") })),
  ),
];

const messages = projects
  .filter((p) => p.id === "omnisaas")
  .flatMap((p) => messageRows.parse({ project: p.id, texts: textsOf(rootOf(p.id)) }));
const editors = new Map<string, Row[]>(Object.values(KIND_COLLECTION).map((c) => [c, []]));
const cached: Row[] = [];
for (const p of projects.filter((x) => x.id === "omnisaas")) {
  const texts = textsOf(rootOf(p.id));
  const words: Record<string, string> = {};
  for (const f of texts.filter((x) => x.path.startsWith("messages/config/") && x.path.endsWith("/en.json")))
    Object.assign(words, JSON.parse(f.text));
  for (const f of texts.filter((x) => !x.path.startsWith("messages/"))) {
    cached.push({
      id: `${p.id}--${slug.parse(f.path)}`,
      project: p.id,
      path: f.path,
      area: f.path.split("/")[0],
      text: f.text,
    });
    for (const e of entriesOf(f.path, f.text, (k) => words[k] ?? k))
      editors.get(KIND_COLLECTION[e.kind])!.push({
        id: `${p.id}--${slug.parse(`${f.path} ${e.name || "file"}`)}`,
        project: p.id,
        file: f.path,
        name: e.name,
        ...e.row,
      });
  }
}

const write = (name: string, rows: unknown[]) => writeFileSync(seed(name), JSON.stringify(rows, null, 2) + "\n");
write("site-files.json", files);
write("i18n-messages.json", messages);
for (const [collection, rows] of editors) write(`${collection}.json`, rows);
write("config-files.json", cached);
for (const old of ["gherkin-tests.json", "gherkin-tours.json"]) if (existsSync(seed(old))) rmSync(seed(old));
if (existsSync(seed("changes.json"))) rmSync(seed("changes.json"));
console.log(
  `Wrote ${files.length} site files, ${messages.length} messages and ${[...editors.values()].flat().length} editor records.`,
);
