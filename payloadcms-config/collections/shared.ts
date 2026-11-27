export {
  anyone,
  asText,
  idOf,
  inLanguage,
  loggedIn,
  ruleError,
  scalar,
  words,
  type Words,
} from "saastemlycrm-design-system/payload";
import { IS_TEMP_MOCK, TempMockError } from "saastemlycrm-design-system/env";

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
