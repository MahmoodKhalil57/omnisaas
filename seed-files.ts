import { readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import path from "node:path";
import { siteFile } from "./src/files.ts";

const here = import.meta.dirname;
const projects = JSON.parse(readFileSync(path.join(here, "src/seed/projects.json"), "utf8")) as {
  id: string;
  siteUrl: string;
}[];
const folders: Record<string, string> = {
  goldensea: path.join(here, "../goldensea/public"),
  omnisaas: path.join(here, "public"),
};
const walk = (dir: string): string[] =>
  readdirSync(dir)
    .sort()
    .flatMap((name) => {
      const p = path.join(dir, name);
      return statSync(p).isDirectory() ? walk(p) : [p];
    });

const files = projects.flatMap((project) => {
  const root = folders[project.id];
  if (!root) throw new Error(`seed-files.ts doesn't know where ${project.id}'s public folder is.`);
  return walk(root).map((file) =>
    siteFile(project, `public/${path.relative(root, file).split(path.sep).join("/")}`, statSync(file).size),
  );
});

const replaced = JSON.parse(readFileSync(path.join(here, "src/seed/changes.json"), "utf8")) as {
  replaces: string;
  sourceUrl: string;
  createdAt: string;
}[];
for (const change of replaced.toSorted((a, b) => a.createdAt.localeCompare(b.createdAt))) {
  const file = files.find((f) => f.id === change.replaces);
  if (!file) throw new Error(`changes.json replaces ${change.replaces}, which isn't a site file.`);
  Object.assign(file, { liveUrl: change.sourceUrl, changedAt: change.createdAt });
}

writeFileSync(path.join(here, "src/seed/site-files.json"), JSON.stringify(files, null, 2) + "\n");
console.log(`Wrote ${files.length} site files for ${projects.map((p) => p.id).join(", ")}.`);
