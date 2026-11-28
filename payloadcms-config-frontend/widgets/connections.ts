import { connection, localize } from "saastemlycrm-design-system/contracts";
import { words } from "../../lib/collections.ts";

interface Provider {
  provider: string;
  label: { en: string; ar: string };
  title: { en: string; ar: string };
  subhead: { en: string; ar: string };
}

export const connectionCard = ({ provider, label, title, subhead }: Provider) =>
  connection({
    title: words(title),
    subhead: words(subhead),
    size: "m",
    rows: 4,
    format: () => ({ provider, label: localize(label) }),
  });
