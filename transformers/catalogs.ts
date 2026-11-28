import { z } from "zod";
import { catalogFile, featureRow, messageRow } from "../validators/catalogs.ts";
import { text } from "../validators/scan.ts";
import { slug } from "./files.ts";

const catalogOf = (path: string) => path.replace(/\/[^/]+\.json$/, "");
const localeOf = (path: string) => /\/([^/]+)\.json$/.exec(path)?.[1] ?? "";

const strings = (raw: string): Record<string, string> | undefined => {
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return undefined;
  }
  const file = catalogFile.safeParse(parsed);
  if (!file.success) return undefined;
  return Object.fromEntries(Object.entries(file.data).filter((e): e is [string, string] => typeof e[1] === "string"));
};

export const messageRows = z
  .object({ project: z.string(), texts: z.array(text) })
  .transform(({ project, texts }) => {
    const catalogs = new Map<string, Record<string, Record<string, string>>>();
    for (const t of texts.filter((x) => x.path.startsWith("messages/") && x.path.endsWith(".json"))) {
      const found = strings(t.text);
      if (!found) continue;
      const catalog = catalogs.get(catalogOf(t.path)) ?? {};
      catalog[localeOf(t.path)] = found;
      catalogs.set(catalogOf(t.path), catalog);
    }
    return [...catalogs].flatMap(([catalog, locales]) =>
      [...new Set(Object.values(locales).flatMap((l) => Object.keys(l)))].sort().map((key) => ({
        id: `${project}--${slug.parse(catalog)}--${key}`,
        project,
        catalog,
        key,
        en: locales.en?.[key] ?? "",
        ar: locales.ar?.[key] ?? "",
      })),
    );
  })
  .pipe(z.array(messageRow));

const machineFeature = (raw: string) => {
  try {
    const m = JSON.parse(raw) as {
      description?: string;
      meta?: { feature?: { name?: string } };
      states?: Record<string, { meta?: { scenario?: unknown } }>;
    };
    return {
      feature: m.meta?.feature?.name ?? m.description ?? "",
      scenarios: Object.values(m.states ?? {}).filter((s) => s.meta?.scenario).length,
    };
  } catch {
    return undefined;
  }
};

const machineRows = (project: string, texts: { path: string; text: string }[], tours: boolean) =>
  texts
    .filter((t) => t.path.endsWith(".json") && t.path.startsWith(tours ? "tour-sm/" : "test-sm/"))
    .flatMap((t) => {
      const found = machineFeature(t.text);
      return found?.feature
        ? [{ id: `${project}--${slug.parse(t.path)}`, project, path: t.path, ...found, text: t.text }]
        : [];
    });

export const featureRows = z
  .object({ project: z.string(), texts: z.array(text), tours: z.boolean() })
  .transform(({ project, texts, tours }) =>
    texts
      .filter((t) => t.path.endsWith(".feature") && t.path.startsWith("features/tours/") === tours)
      .map((t) => ({
        id: `${project}--${slug.parse(t.path)}`,
        project,
        path: t.path,
        feature: /^\s*Feature:\s*(.+)$/m.exec(t.text)?.[1]?.trim() ?? t.path,
        scenarios: (t.text.match(/^\s*Scenario( Outline)?:/gm) ?? []).length,
        text: t.text,
      }))
      .concat(machineRows(project, texts, tours)),
  )
  .pipe(z.array(featureRow));
