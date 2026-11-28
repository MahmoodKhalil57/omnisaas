import type { CollectionConfig, PayloadRequest } from "payload";
import { findAll, hostOf } from "saastemlycrm-design-system/payload";
import type { At } from "saastemlycrm-design-system/contracts";
import { scalar } from "../../lib/collections.ts";
import { t } from "../../lib/i18n.ts";
import { slug } from "../../transformers/files.ts";
import {
  KIND_COLLECTION,
  entriesOf,
  rowOf,
  valueOf,
  formatJson,
  writeEntry,
  type Json,
  type Kind,
  type Row,
} from "../../custom-ts-frontend/lenses.ts";
import { say as inLanguage, syncRows } from "../endpoints/scan.ts";
import {
  catalogFor,
  keyPrefix,
  takeTexts,
  withTexts,
  type Catalog,
  type TextChange,
} from "../../custom-ts-frontend/texts.ts";

const EDITED = /^(payloadcms-config-backend|payloadcms-config-frontend|business-sm|test-sm|tour-sm)\//;
const KINDS = Object.entries(KIND_COLLECTION) as [Kind, string][];
const kindOfCollection = (collection: string) => KINDS.find(([, c]) => c === collection)?.[0];

const failed = (e: unknown) => (e instanceof Error ? e.message : String(e));

export const catalogsOf = (texts: { path: string; text: string }[]) => {
  const files = new Map<string, Catalog>();
  for (const f of texts)
    if (f.path.startsWith("messages/config/") && /\/(en|ar)\.json$/.test(f.path))
      try {
        files.set(f.path, JSON.parse(f.text) as Catalog);
      } catch {
        continue;
      }
  const merged = (locale: string): Catalog =>
    Object.assign({}, ...[...files].filter(([p]) => p.endsWith(`/${locale}.json`)).map(([, c]) => c));
  return { files, en: merged("en"), ar: merged("ar") };
};

const wordsOf = (texts: { path: string; text: string }[]): Catalog => {
  const words: Catalog = {};
  for (const f of texts)
    if (f.path.startsWith("messages/") && f.path.endsWith("/en.json") && !f.path.startsWith("messages/tours/"))
      try {
        Object.assign(words, JSON.parse(f.text));
      } catch {
        continue;
      }
  return words;
};

const usedKeys = (v: unknown, out = new Set<string>()): Set<string> => {
  if (Array.isArray(v)) for (const x of v) usedKeys(x, out);
  else if (v && typeof v === "object") {
    const o = v as Record<string, unknown>;
    for (const k of ["$t", "$m"]) if (typeof o[k] === "string") out.add(o[k] as string);
    for (const x of Object.values(o)) usedKeys(x, out);
  }
  return out;
};

export const sayFrom = (texts: { path: string; text: string }[]) => {
  const { en } = catalogsOf(texts);
  return (key: string) => en[key] ?? key;
};

export function editorRows(project: string, texts: { path: string; text: string }[]): Map<string, Row[]> {
  const { en, ar } = catalogsOf(texts);
  const say = (key: string) => en[key] ?? key;
  const all = wordsOf(texts);
  const rows = new Map<string, Row[]>(KINDS.map(([, c]) => [c, []]));
  for (const f of texts.filter((x) => EDITED.test(x.path) && x.path.endsWith(".json") && !x.path.includes("/steps/"))) {
    let entries;
    try {
      entries = entriesOf(f.path, f.text, say);
    } catch {
      continue;
    }
    for (const e of entries)
      rows.get(KIND_COLLECTION[e.kind])!.push({
        id: `${project}--${slug.parse(`${f.path} ${e.name || "file"}`)}`,
        project,
        file: f.path,
        name: e.name,
        ...withTexts(e.row, en, ar),
        ...(e.kind === "value" || e.kind === "page"
          ? { words: Object.fromEntries([...usedKeys(e.row.value)].map((k) => [k, all[k] ?? k])) }
          : {}),
      });
  }
  return rows;
}

export async function syncEditors(req: PayloadRequest, project: string, texts: { path: string; text: string }[]) {
  let count = 0;
  for (const [collection, list] of editorRows(project, texts))
    if (list.length || texts.some((x) => EDITED.test(x.path)))
      count += await syncRows(req, collection, project, list as never);
  return count;
}

export const editorWrite: At<CollectionConfig, ["hooks", "beforeChange", number]> = async ({
  data,
  originalDoc,
  req,
  collection,
}) => {
  if (req.context?.seed || req.context?.fromDisk || !originalDoc) return data;
  const kind = kindOfCollection(collection.slug);
  if (!kind) return data;
  const before = originalDoc as Row;
  const host = hostOf(req);
  if (!host) throw new Error(inLanguage(req, t("endpoints_git_no_host")));
  const row = { ...before, ...data } as Row;
  const path = scalar(before.file);
  const [file] = await findAll(req, "config-files", {
    project: { equals: scalar(before.project) },
    path: { equals: path },
  });
  const [owner] = await findAll(req, "projects", { id: { equals: scalar(before.project) } });
  const cached = (await findAll(req, "config-files", { project: { equals: scalar(before.project) } })).map((c) => ({
    id: scalar(c.id),
    path: scalar(c.path),
    text: scalar(c.text),
  }));
  const catalogs = catalogsOf(cached);
  const taken = takeTexts(row, catalogs.en, catalogs.ar, keyPrefix(path, scalar(before.name)));
  let text: string;
  let value;
  try {
    value = valueOf(kind, taken.row);
    text = writeEntry(path, scalar(file?.text) || "{}", scalar(before.name), value);
  } catch (e) {
    throw new Error(inLanguage(req, t("endpoints_editors_invalid", { problem: failed(e) })));
  }
  const folder = scalar(owner?.folder);
  const save = async (at: string, body: string) => {
    await host("write_text", { folder, path: at, text: body });
    const known = cached.find((c) => c.path === at);
    if (known)
      await req.payload.update({
        collection: "config-files",
        id: known.id,
        data: { text: body },
        context: { seed: true },
      } as never);
    else
      await req.payload.create({
        collection: "config-files",
        data: {
          id: `${scalar(before.project)}--${slug.parse(at)}`,
          project: scalar(before.project),
          path: at,
          area: at.split("/")[0],
          text: body,
        },
        context: { seed: true },
      } as never);
  };
  await save(path, text);
  const byCatalog = new Map<string, TextChange[]>();
  for (const change of taken.changes) {
    const dir = catalogFor(path, change.key, catalogs.files);
    byCatalog.set(dir, [...(byCatalog.get(dir) ?? []), change]);
  }
  for (const [dir, changes] of byCatalog)
    for (const locale of ["en", "ar"] as const) {
      const at = `${dir}${locale}.json`;
      const words: Catalog = { ...catalogs.files.get(at) };
      for (const c of changes) words[c.key] = c[locale];
      await save(at, formatJson(words as Json));
    }
  const keys = Object.fromEntries(Object.entries(taken.row).filter(([k]) => k in data || k.endsWith("Key")));
  const merged = { ...data, ...keys };
  return kind === "test" || kind === "tour" ? { ...merged, ...rowOf(kind, value, (k) => k) } : merged;
};
