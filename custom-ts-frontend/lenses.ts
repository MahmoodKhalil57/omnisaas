import {
  featureForm,
  fromGherkin,
  gherkinOf,
  type FeatureForm,
  type FeatureMachine,
  type Scenario,
  type StepMeta,
} from "test-runner/gherkin";

export type Json = null | boolean | number | string | Json[] | { [k: string]: Json };
type Obj = { [k: string]: Json };
export type Row = Record<string, unknown>;

export type Kind = "collection" | "global" | "endpoint" | "page" | "machine" | "test" | "tour" | "value";

export const KIND_COLLECTION: Record<Kind, string> = {
  collection: "data-collections",
  global: "data-globals",
  endpoint: "endpoints",
  page: "pages",
  machine: "machines",
  test: "tests",
  tour: "tour-scripts",
  value: "values",
};

const said = (v: unknown): string => (typeof v === "string" ? v : typeof v === "number" ? String(v) : "");
const isObj = (v: unknown): v is Obj => !!v && typeof v === "object" && !Array.isArray(v);
const text = (v: Json | undefined): string | undefined =>
  isObj(v) && typeof v.$t === "string" && Object.keys(v).length === 1 ? v.$t : undefined;
const str = (v: Json | undefined): string | undefined => (typeof v === "string" ? v : undefined);
const bool = (v: Json | undefined): boolean | undefined => (typeof v === "boolean" ? v : undefined);
const strs = (v: Json | undefined): string[] | undefined =>
  Array.isArray(v) && v.every((x) => typeof x === "string") ? (v as string[]) : undefined;

const rest = (value: Obj, taken: string[]): string => {
  const keep = Object.fromEntries(Object.entries(value).filter(([k]) => !taken.includes(k)));
  return Object.keys(keep).length ? JSON.stringify(keep, null, 2) : "";
};
const orderOf = (value: Obj): string => Object.keys(value).join(",");

const rebuild = (raw: unknown, orderText: unknown, made: Obj): Obj => {
  const keep = (typeof raw === "string" && raw.trim() ? JSON.parse(raw) : {}) as Obj;
  const order = typeof orderText === "string" && orderText ? orderText.split(",") : [];
  const all: Obj = { ...keep, ...made };
  const keys = [...order.filter((k) => k in all), ...Object.keys(all).filter((k) => !order.includes(k))];
  return Object.fromEntries(keys.map((k) => [k, all[k]!]));
};

const put = (out: Obj, key: string, value: Json | undefined) => {
  if (value !== undefined && value !== null && value !== "") out[key] = value;
};
const textOf = (key: unknown): Json | undefined => (typeof key === "string" && key ? { $t: key } : undefined);

export type Say = (key: string) => string;

function fieldRow(f: Json, say: Say): Row {
  if (!isObj(f) || typeof f.type !== "string" || ("name" in f && typeof f.name !== "string"))
    return { blockType: "other", json: f };
  const taken: string[] = ["type"];
  const take = <T>(key: string, got: T | undefined): T | undefined => {
    if (got !== undefined) taken.push(key);
    return got;
  };
  const admin = isObj(f.admin) ? f.admin : undefined;
  const adminTaken: string[] = [];
  const takeAdmin = <T>(key: string, got: T | undefined): T | undefined => {
    if (got !== undefined) adminTaken.push(key);
    return got;
  };
  const labelKey = take("label", text(f.label));
  const options =
    Array.isArray(f.options) &&
    f.options.every(
      (o) =>
        isObj(o) &&
        typeof o.value === "string" &&
        Object.keys(o).every((k) => k === "value" || (k === "label" && text(o.label))),
    )
      ? take(
          "options",
          f.options.map((o) => ({ value: (o as Obj).value as string, labelKey: text((o as Obj).label) ?? "" })),
        )
      : undefined;
  const row: Row = {
    blockType: "field",
    type: f.type,
    name: take("name", str(f.name)) ?? "",
    labelKey: labelKey ?? "",
    label: labelKey ? say(labelKey) : "",
    required: take("required", bool(f.required)),
    unique: take("unique", bool(f.unique)),
    index: take("index", bool(f.index)),
    relationTo: take("relationTo", str(f.relationTo)) ?? "",
    hasMany: take("hasMany", bool(f.hasMany)),
    options: options ?? [],
    descriptionKey: takeAdmin("description", text(admin?.description)) ?? "",
    readOnly: takeAdmin("readOnly", bool(admin?.readOnly)),
    position: takeAdmin("position", str(admin?.position)),
    nested: take("fields", Array.isArray(f.fields) ? true : undefined) ?? false,
    tabbed:
      take(
        "tabs",
        Array.isArray(f.tabs) && f.tabs.every((t) => isObj(t) && Array.isArray(t.fields)) ? true : undefined,
      ) ?? false,
  };
  if (admin && adminTaken.length) {
    taken.push("admin");
    row.adminRest = rest(admin, adminTaken);
    row.adminOrder = orderOf(admin);
  }
  row.rest = rest(f, taken);
  row.order = orderOf(f);
  return row;
}

export function flatFields(fields: Json[], say: Say, at = ""): Row[] {
  return fields.flatMap((f, i) => {
    const path = `${at}${i}`;
    const row: Row = {
      ...fieldRow(f, say),
      path,
      depth: path.split(".fields.").length + path.split(".tabs.").length - 2,
    };
    const own = f as Obj;
    const tabs = row.tabbed
      ? (own.tabs as Obj[]).flatMap((t, j) => {
          const tabPath = `${path}.tabs.${j}`;
          const labelKey = text(t.label);
          return [
            {
              blockType: "tab",
              path: tabPath,
              depth: (row.depth as number) + 1,
              labelKey: labelKey ?? "",
              label: labelKey ? say(labelKey) : "",
              rest: rest(t, labelKey ? ["label", "fields"] : ["fields"]),
              order: orderOf(t),
            },
            ...flatFields(t.fields as Json[], say, `${tabPath}.fields.`),
          ];
        })
      : [];
    const inner = row.nested ? flatFields(own.fields as Json[], say, `${path}.fields.`) : [];
    return [row, ...tabs, ...inner];
  });
}

export function treeFields(rows: Row[], at = ""): Json[] {
  const direct = rows.filter((r) => {
    const p = said(r.path);
    return p.startsWith(at) && /^\d+$/.test(p.slice(at.length));
  });
  return direct.map((r) => {
    const value = fieldValue(r) as Obj;
    if (r.blockType === "other") return value;
    const path = String(r.path);
    if (r.nested) value.fields = treeFields(rows, `${path}.fields.`);
    if (r.tabbed)
      value.tabs = rows
        .filter(
          (t) =>
            t.blockType === "tab" && new RegExp(`^${path.replace(/\./g, "\\.")}\\.tabs\\.\\d+$`).test(String(t.path)),
        )
        .map((t) =>
          rebuild(t.rest, t.order, {
            ...(t.labelKey ? { label: { $t: said(t.labelKey) } } : {}),
            fields: treeFields(rows, `${said(t.path)}.fields.`),
          }),
        );
    return r.nested || r.tabbed ? rebuild(r.rest, r.order, value) : value;
  });
}

function fieldValue(row: Row): Json {
  if (row.blockType === "other") return (typeof row.json === "string" ? JSON.parse(row.json) : row.json) as Json;
  const made: Obj = { type: String(row.type) };
  put(made, "name", row.name as string);
  put(made, "label", textOf(row.labelKey));
  for (const k of ["required", "unique", "index", "hasMany"])
    if (typeof row[k] === "boolean") made[k] = row[k] as boolean;
  put(made, "relationTo", row.relationTo as string);
  const options = (row.options as { value: string; labelKey?: string }[] | undefined) ?? [];
  if (options.length)
    made.options = options.map((o): Json =>
      o.labelKey ? { value: o.value, label: { $t: o.labelKey } } : { value: o.value },
    );
  if (row.adminOrder !== undefined) {
    const admin: Obj = {};
    put(admin, "description", textOf(row.descriptionKey));
    if (typeof row.readOnly === "boolean") admin.readOnly = row.readOnly;
    put(admin, "position", row.position as string);
    made.admin = rebuild(row.adminRest, row.adminOrder, admin);
  }
  return rebuild(row.rest, row.order, made);
}

const ACCESS = ["read", "create", "update", "delete"] as const;

function configRow(value: Obj, say: Say, global: boolean): Row {
  const taken = ["slug"];
  const labels = isObj(value.labels) ? value.labels : undefined;
  const singular = text(labels?.singular);
  const plural = text(labels?.plural);
  const label = text(value.label);
  if (!global && labels && singular && plural && Object.keys(labels).length === 2) taken.push("labels");
  if (global && label) taken.push("label");
  const access =
    isObj(value.access) &&
    Object.entries(value.access).every(([k, v]) => ACCESS.includes(k as never) && typeof v === "string")
      ? (taken.push("access"), value.access as Record<string, string>)
      : undefined;
  const fields = Array.isArray(value.fields) ? (taken.push("fields"), value.fields) : [];
  const admin = isObj(value.admin) ? value.admin : undefined;
  const adminTaken: string[] = [];
  const group = text(admin?.group);
  if (group) adminTaken.push("group");
  const descriptionKey = text(admin?.description);
  if (descriptionKey) adminTaken.push("description");
  const useAsTitle = str(admin?.useAsTitle);
  if (useAsTitle) adminTaken.push("useAsTitle");
  const columns = strs(admin?.defaultColumns);
  if (columns) adminTaken.push("defaultColumns");
  if (admin && adminTaken.length) taken.push("admin");
  const titleKey = global ? label : plural;
  return {
    slug: said(value.slug),
    title: titleKey ? say(titleKey) : said(value.slug),
    singularKey: global ? "" : taken.includes("labels") ? singular : "",
    pluralKey: global ? "" : taken.includes("labels") ? plural : "",
    labelKey: global && label ? label : "",
    groupKey: group ?? "",
    descriptionKey: descriptionKey ?? "",
    useAsTitle: useAsTitle ?? "",
    defaultColumns: (columns ?? []).map((name) => ({ name })),
    accessRead: access?.read ?? "",
    accessCreate: access?.create ?? "",
    accessUpdate: access?.update ?? "",
    accessDelete: access?.delete ?? "",
    access: access !== undefined,
    fields: flatFields(fields, say),
    adminRest: admin && adminTaken.length ? rest(admin, adminTaken) : undefined,
    adminOrder: admin && adminTaken.length ? orderOf(admin) : undefined,
    rest: rest(value, taken),
    order: orderOf(value),
  };
}

function configValue(row: Row, global: boolean): Json {
  const made: Obj = { slug: String(row.slug) };
  if (!global && row.singularKey && row.pluralKey)
    made.labels = { singular: { $t: said(row.singularKey) }, plural: { $t: said(row.pluralKey) } };
  if (global) put(made, "label", textOf(row.labelKey));
  if (row.access) {
    const access: Obj = {};
    put(access, "read", row.accessRead as string);
    if (!global) put(access, "create", row.accessCreate as string);
    put(access, "update", row.accessUpdate as string);
    if (!global) put(access, "delete", row.accessDelete as string);
    made.access = access;
  }
  if (row.adminOrder !== undefined) {
    const admin: Obj = {};
    put(admin, "group", textOf(row.groupKey));
    put(admin, "description", textOf(row.descriptionKey));
    put(admin, "useAsTitle", row.useAsTitle as string);
    const columns = ((row.defaultColumns as { name: string }[] | undefined) ?? []).map((c) => c.name);
    if (columns.length) admin.defaultColumns = columns;
    made.admin = rebuild(row.adminRest, row.adminOrder, admin);
  }
  made.fields = treeFields((row.fields as Row[] | undefined) ?? []);
  return rebuild(row.rest, row.order, made);
}

function endpointRow(value: Obj): Row {
  return {
    path: value.path,
    method: value.method,
    handler: value.handler,
    rest: rest(value, ["path", "method", "handler"]),
    order: orderOf(value),
  };
}

function machineRow(value: Obj, say: Say): Row {
  const meta = isObj(value.meta) ? value.meta : {};
  const allText = (m: Json | undefined) => isObj(m) && Object.values(m).every((x) => text(x) !== undefined);
  const named = (m: Json | undefined) =>
    allText(m)
      ? Object.entries(m as Obj).map(([name, label]) => ({
          name,
          labelKey: text(label) ?? "",
          label: text(label) ? say(text(label)!) : "",
        }))
      : [];
  const states = isObj(value.states) ? value.states : {};
  return {
    machineId: value.id,
    initial: value.initial,
    descriptionKey: text(value.description) ?? "",
    description: text(value.description) ? say(text(value.description)!) : "",
    events: named(meta.events),
    guards: named(meta.guards),
    states: Object.entries(states).map(([name, s]) => ({
      name,
      moves: Object.entries(isObj(s) && isObj(s.on) ? s.on : {}).flatMap(([event, target]) =>
        [target].flat().map((t, _i, all) => ({
          event,
          target: typeof t === "string" ? t : said((t as Obj).target),
          guard: typeof t === "string" ? "" : (str((t as Obj).guard) ?? ""),
          many: all.length > 1 || Array.isArray(target),
        })),
      ),
      rest: rest(isObj(s) ? s : {}, ["on"]),
      order: orderOf(isObj(s) ? s : {}),
    })),
    rest: rest(value, ["id", "initial", "description", "states"].concat(isObj(value.meta) ? ["meta"] : [])),
    order: orderOf(value),
    metaOrder: isObj(value.meta) ? orderOf(value.meta) : undefined,
    metaRest: isObj(value.meta)
      ? rest(
          value.meta,
          ["events", "guards"].filter((k) => allText(meta[k])),
        )
      : undefined,
  };
}

function machineValue(row: Row): Json {
  const made: Obj = { id: String(row.machineId), initial: String(row.initial) };
  put(made, "description", textOf(row.descriptionKey));
  if (row.metaOrder !== undefined) {
    const meta: Obj = {};
    const named = (list: unknown) =>
      Object.fromEntries(
        ((list as { name: string; labelKey: string }[]) ?? []).map((e) => [e.name, { $t: e.labelKey }]),
      );
    if ((row.events as unknown[] | undefined)?.length) meta.events = named(row.events);
    if ((row.guards as unknown[] | undefined)?.length) meta.guards = named(row.guards);
    made.meta = rebuild(row.metaRest, row.metaOrder, meta);
  }
  const states: Obj = {};
  for (const s of (row.states as Row[] | undefined) ?? []) {
    const on: Obj = {};
    const moves = (s.moves as { event: string; target: string; guard?: string; many?: boolean }[] | undefined) ?? [];
    for (const event of new Set(moves.map((m) => m.event))) {
      const list = moves
        .filter((m) => m.event === event)
        .map((m) => (m.guard ? { target: m.target, guard: m.guard } : m.target));
      on[event] = list.length > 1 || moves.find((m) => m.event === event)?.many ? list : list[0]!;
    }
    states[said(s.name)] = rebuild(s.rest, s.order, Object.keys(on).length ? { on } : {});
  }
  made.states = states;
  return rebuild(row.rest, row.order, made);
}

const STEP = /^(Given|When|Then|And|But|\*) $/;

const stepRow = (step: StepMeta): Row => ({
  keyword: STEP.test(step.keyword) ? step.keyword.trim() : step.keyword,
  text: step.text,
  docString: step.docString?.content ?? "",
  table: step.table
    ? step.table.map((r) => r.map((c) => c.replace(/\\/g, "\\\\").replace(/\|/g, "\\|")).join(" | ")).join("\n")
    : "",
  stepRest: JSON.stringify({
    ...(step.docString ? { docString: { ...step.docString, content: undefined } } : {}),
    ...(step.background ? { background: true } : {}),
    ...(STEP.test(step.keyword) ? {} : { keyword: step.keyword }),
  }),
});

const cells = (line: string) => line.split(/(?<!\\) \| /).map((c) => c.replace(/\\\|/g, "|").replace(/\\\\/g, "\\"));

const stepOf = (row: Row): StepMeta => {
  const kept = JSON.parse(said(row.stepRest) || "{}") as {
    docString?: { delimiter?: string; mediaType?: string };
    background?: true;
    keyword?: string;
  };
  const doc = said(row.docString);
  const table = said(row.table);
  return {
    keyword: kept.keyword ?? `${said(row.keyword)} `,
    text: said(row.text),
    ...(kept.docString || doc ? { docString: { ...kept.docString, content: doc } } : {}),
    ...(table ? { table: table.split("\n").map(cells) } : {}),
    ...(kept.background ? { background: true as const } : {}),
  };
};

const tagsOf = (tags: string[] | undefined) => (tags ?? []).join(" ");
const tagList = (text: unknown) => {
  const list = said(text).split(/\s+/).filter(Boolean);
  return list.length ? list : undefined;
};

function featureRow(value: Obj): Row {
  const machine = value as unknown as FeatureMachine;
  const form = featureForm(machine);
  const { keyword, name, description, tags, ...featureRest } = form.feature;
  return {
    machineId: machine.id,
    feature: name,
    featureDescription: description ?? "",
    featureTags: tagsOf(tags),
    scenarioCount: form.scenarios.length,
    hasBackground: !!form.background,
    backgroundName: form.background?.name ?? "",
    backgroundSteps: (form.background?.steps ?? []).map(stepRow),
    scenarios: form.scenarios.map(({ steps, keyword: k, name: n, description: d, tags: t, ...scenarioRest }) => ({
      name: n,
      description: d ?? "",
      tags: tagsOf(t),
      steps: steps.map(stepRow),
      scenarioRest: JSON.stringify({ keyword: k, ...scenarioRest }),
    })),
    featureRest: JSON.stringify({
      keyword,
      ...featureRest,
      ...(form.background ? { background: { ...form.background, steps: undefined, name: undefined } } : {}),
      description: description === undefined ? null : undefined,
    }),
  };
}

function featureValue(row: Row): Json {
  const kept = JSON.parse(said(row.featureRest) || "{}") as {
    keyword: string;
    language?: string;
    background?: { keyword: string; description?: string };
    description?: null;
  };
  const description = said(row.featureDescription);
  const form: FeatureForm = {
    feature: {
      keyword: kept.keyword ?? "Feature",
      name: said(row.feature),
      ...(description || kept.description !== null ? { description } : {}),
      ...(tagList(row.featureTags) ? { tags: tagList(row.featureTags) } : {}),
      ...(kept.language ? { language: kept.language } : {}),
    },
    ...(row.hasBackground
      ? {
          background: {
            keyword: kept.background?.keyword ?? "Background",
            ...(said(row.backgroundName) ? { name: said(row.backgroundName) } : {}),
            ...(kept.background?.description ? { description: kept.background.description } : {}),
            steps: ((row.backgroundSteps as Row[] | undefined) ?? []).map(stepOf),
          },
        }
      : {}),
    scenarios: ((row.scenarios as Row[] | undefined) ?? []).map((sc) => {
      const keep = JSON.parse(said(sc.scenarioRest) || "{}") as Omit<Scenario, "name">;
      return {
        ...keep,
        keyword: keep.keyword ?? "Scenario",
        name: said(sc.name),
        ...(said(sc.description) ? { description: said(sc.description) } : {}),
        ...(tagList(sc.tags) ? { tags: tagList(sc.tags) } : {}),
        steps: ((sc.steps as Row[] | undefined) ?? []).map(stepOf),
      };
    }),
  };
  return fromGherkin(gherkinOf(form), said(row.machineId)) as unknown as Json;
}

export function kindOf(path: string, value: Json): Kind {
  if (path.startsWith("business-sm/")) return "machine";
  if (path.startsWith("test-sm/")) return "test";
  if (path.startsWith("tour-sm/")) return "tour";
  if (!isObj(value)) return "value";
  if (
    path.startsWith("payloadcms-config-backend/collections/") &&
    typeof value.slug === "string" &&
    Array.isArray(value.fields)
  )
    return "collection";
  if (
    path.startsWith("payloadcms-config-backend/globals/") &&
    typeof value.slug === "string" &&
    Array.isArray(value.fields)
  )
    return "global";
  if (path.includes("/endpoints/") && typeof value.path === "string" && typeof value.handler === "string")
    return "endpoint";
  if (path.startsWith("payloadcms-config-frontend/pages/") && value.$use === "#lib.ds.widgets") return "page";
  return "value";
}

export function rowOf(kind: Kind, value: Json, say: Say): Row {
  if (kind === "collection" || kind === "global") return configRow(value as Obj, say, kind === "global");
  if (kind === "endpoint") return endpointRow(value as Obj);
  if (kind === "machine") return machineRow(value as Obj, say);
  if (kind === "test" || kind === "tour") return featureRow(value as Obj);
  return { value };
}

export function valueOf(kind: Kind, row: Row): Json {
  if (kind === "collection" || kind === "global") return configValue(row, kind === "global");
  if (kind === "endpoint")
    return rebuild(row.rest, row.order, { path: said(row.path), method: said(row.method), handler: said(row.handler) });
  if (kind === "machine") return machineValue(row);
  if (kind === "test" || kind === "tour") return featureValue(row);
  return (row.value ?? null) as Json;
}

export interface Entry {
  kind: Kind;
  path: string;
  name: string;
  row: Row;
}

const WHOLE = (path: string) => path.startsWith("test-sm/") || path.startsWith("tour-sm/");

export function entriesOf(path: string, raw: string, say: Say): Entry[] {
  const parsed = JSON.parse(raw) as Json;
  if (WHOLE(path)) {
    const kind = kindOf(path, parsed);
    return [{ kind, path, name: "", row: rowOf(kind, parsed, say) }];
  }
  if (!isObj(parsed)) return [];
  return Object.entries(parsed)
    .filter(([name]) => !name.startsWith("$"))
    .map(([name, value]) => {
      const kind = kindOf(path, value);
      return { kind, path, name, row: rowOf(kind, value, say) };
    });
}

const compact = (json: string) =>
  json
    .replace(/\{\n\s+("\$(?:t|m|ref|fn)": "(?:[^"\\]|\\.)*")\n\s+\}/g, "{ $1 }")
    .replace(/\[\n((?:\s+"(?:[^"\\]|\\.)*",?\n)+)\s+\]/g, (all, items: string) => {
      const one = `[${items
        .split("\n")
        .map((l) => l.trim())
        .filter(Boolean)
        .join(" ")}]`;
      return one.length <= 80 ? one : all;
    });

export const formatJson = (value: Json) => `${compact(JSON.stringify(value, null, 2))}\n`;

export function writeEntry(path: string, raw: string, name: string, value: Json): string {
  if (WHOLE(path)) return formatJson(value);
  const parsed = JSON.parse(raw) as Obj;
  parsed[name] = value;
  return formatJson(parsed);
}
