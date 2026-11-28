import type { Row } from "./lenses.ts";

export type Catalog = Record<string, string>;

export interface TextChange {
  key: string;
  en: string;
  ar: string;
}

const KEY = /^(.+)Key$/;
const RAW = new Set(["value", "json"]);

const walk = (v: unknown, visit: (o: Record<string, unknown>, at: string[]) => void, at: string[] = []) => {
  if (Array.isArray(v)) v.forEach((x, i) => walk(x, visit, [...at, String(i)]));
  else if (v && typeof v === "object") {
    const o = v as Record<string, unknown>;
    visit(o, at);
    for (const [k, x] of Object.entries(o)) if (!RAW.has(k)) walk(x, visit, [...at, k]);
  }
};

export function withTexts<T>(row: T, en: Catalog, ar: Catalog): T {
  const copy = structuredClone(row);
  walk(copy, (o) => {
    for (const [k, v] of Object.entries(o)) {
      const base = KEY.exec(k)?.[1];
      if (!base || typeof v !== "string") continue;
      o[base] = v ? (en[v] ?? "") : "";
      o[`${base}Ar`] = v ? (ar[v] ?? "") : "";
    }
  });
  return copy;
}

const slugPart = (s: string) =>
  s
    .replace(/([a-z0-9])([A-Z])/g, "$1_$2")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "");

export const keyPrefix = (file: string, name: string) =>
  slugPart(`${file.replace(/\.json$/, "").replace(/^payloadcms-config-(backend|frontend)\//, "")} ${name}`);

export function takeTexts(row: Row, en: Catalog, ar: Catalog, prefix: string): { row: Row; changes: TextChange[] } {
  const copy = structuredClone(row);
  const changes: TextChange[] = [];
  const taken = new Set(Object.keys(en));
  walk(copy, (o, at) => {
    for (const k of Object.keys(o)) {
      const base = KEY.exec(k)?.[1];
      if (!base || !(base in o || `${base}Ar` in o)) continue;
      const english = typeof o[base] === "string" ? (o[base] as string) : "";
      const arabic = typeof o[`${base}Ar`] === "string" ? (o[`${base}Ar`] as string) : "";
      let key = typeof o[k] === "string" ? (o[k] as string) : "";
      if (!key && !english && !arabic) continue;
      if (!key) {
        const stem = slugPart([prefix, ...at, base].join(" "));
        key = stem;
        for (let n = 2; taken.has(key); n++) key = `${stem}_${n}`;
        taken.add(key);
        o[k] = key;
      }
      if (en[key] !== english || (ar[key] ?? "") !== arabic) changes.push({ key, en: english, ar: arabic });
    }
  });
  return { row: copy, changes };
}

export function catalogFor(file: string, key: string, catalogs: Map<string, Catalog>): string {
  for (const [path, words] of catalogs)
    if (path.endsWith("/en.json") && key in words) return path.slice(0, -"en.json".length);
  return `messages/config/${file.replace(/\.json$/, "").replace(/^payloadcms-config-(backend|frontend)\//, "")}/`;
}
