import { existsSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import path from "node:path";
import { featureRows, messageRows } from "./src/transformers/catalogs.ts";
import { siteFile } from "./src/transformers/files.ts";
import type { Text } from "./src/validators/scan.ts";

const here = import.meta.dirname;
const seed = (name: string) => path.join(here, "src/seed", name);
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
  ...walk(path.join(root, "features"))
    .filter((f) => f.endsWith(".feature"))
    .map((f) => ({ path: rel(root, f), text: readFileSync(f, "utf8") })),
];

const messages = projects
  .filter((p) => p.id === "omnisaas")
  .flatMap((p) => messageRows.parse({ project: p.id, texts: textsOf(rootOf(p.id)) }));
const tests = projects.flatMap((p) => featureRows.parse({ project: p.id, texts: textsOf(rootOf(p.id)), tours: false }));
const tours = projects.flatMap((p) => featureRows.parse({ project: p.id, texts: textsOf(rootOf(p.id)), tours: true }));

const write = (name: string, rows: unknown[]) => writeFileSync(seed(name), JSON.stringify(rows, null, 2) + "\n");
write("site-files.json", files);
write("i18n-messages.json", messages);
write("gherkin-tests.json", tests);
write("gherkin-tours.json", tours);
if (existsSync(seed("changes.json"))) rmSync(seed("changes.json"));
console.log(
  `Wrote ${files.length} site files, ${messages.length} messages, ${tests.length} Gherkin tests and ${tours.length} tours.`,
);
