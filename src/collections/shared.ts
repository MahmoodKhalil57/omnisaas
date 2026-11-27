import type { Access } from "payload";
import { IS_TEMP_MOCK, TempMockError } from "saastemlycrm-design-system/env";

export type Words = string | { en: string; ar: string };

export const words = (text: { en: string; ar: string }): string => text as unknown as string;

export const asText = (text: Words): string => (typeof text === "string" ? text : words(text));

export const inLanguage = (req: { locale?: unknown } | undefined, text: { en: string; ar: string }): string =>
  req?.locale === "ar" ? text.ar : text.en;

export const loggedIn: Access = ({ req }) => Boolean(req.user);
export const anyone: Access = () => true;

export const TODAY = demoToday();

function demoToday(): Date {
  if (IS_TEMP_MOCK) {
    return new Date("2026-11-17T09:30:00.000Z");
  } else {
    throw new TempMockError(
      'TODAY is the demo\'s fixed clock (17 Nov 2026 09:30 UTC): "today" and $today in widget queries need the real clock',
    );
  }
}

export const scalar = (v: unknown): string => (typeof v === "string" ? v : typeof v === "number" ? String(v) : "");

export const idOf = (v: unknown): string | undefined =>
  typeof v === "string" ? v : v && typeof v === "object" && "id" in v ? scalar((v as { id: unknown }).id) : undefined;
