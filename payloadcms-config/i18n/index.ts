type Catalog = Record<string, string>;

const files = import.meta.glob<Catalog>("../../messages/config/**/*.json", { eager: true, import: "default" });

const merged = (locale: string): Catalog =>
  Object.assign(
    {},
    ...Object.entries(files)
      .filter(([file]) => file.endsWith(`/${locale}.json`))
      .map(([, c]) => c),
  );

const en = merged("en");
const ar = merged("ar");

type Params = Record<string, string | number | null | undefined>;

const fill = (text: string, params: Params): string =>
  text.replace(/\{(\w+)\}/g, (all, name: string) => (name in params ? String(params[name] ?? "") : all));

export const t = (key: string, params: Params = {}): { en: string; ar: string } => {
  const text = en[key];
  if (text === undefined) throw new Error(`messages/config has no text called "${key}".`);
  return { en: fill(text, params), ar: fill(ar[key] ?? text, params) };
};
