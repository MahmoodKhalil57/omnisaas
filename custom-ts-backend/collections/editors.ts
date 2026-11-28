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
  writeEntry,
  type Kind,
  type Row,
} from "../../custom-ts-frontend/lenses.ts";
import { say as inLanguage, syncRows } from "../endpoints/scan.ts";

const EDITED = /^(payloadcms-config-backend|payloadcms-config-frontend|business-sm|test-sm|tour-sm)\//;
const KINDS = Object.entries(KIND_COLLECTION) as [Kind, string][];
const kindOfCollection = (collection: string) => KINDS.find(([, c]) => c === collection)?.[0];

const failed = (e: unknown) => (e instanceof Error ? e.message : String(e));

export const sayFrom = (texts: { path: string; text: string }[]) => {
  const words: Record<string, string> = {};
  for (const f of texts)
    if (f.path.startsWith("messages/config/") && f.path.endsWith("/en.json"))
      try {
        Object.assign(words, JSON.parse(f.text));
      } catch {
        continue;
      }
  return (key: string) => words[key] ?? key;
};

export async function syncEditors(req: PayloadRequest, project: string, texts: { path: string; text: string }[]) {
  const say = sayFrom(texts);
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
        ...e.row,
      });
  }
  let count = 0;
  for (const [collection, list] of rows)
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
  if (req.context?.seed || !originalDoc) return data;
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
  let text: string;
  let value;
  try {
    value = valueOf(kind, row);
    text = writeEntry(path, scalar(file?.text) || "{}", scalar(before.name), value);
  } catch (e) {
    throw new Error(inLanguage(req, t("endpoints_editors_invalid", { problem: failed(e) })));
  }
  await host("write_text", { folder: scalar(owner?.folder), path, text });
  if (file)
    await req.payload.update({
      collection: "config-files",
      id: scalar(file.id),
      data: { text },
      context: { seed: true },
    } as never);
  return kind === "test" || kind === "tour" ? { ...data, ...rowOf(kind, value, (k) => k) } : data;
};
