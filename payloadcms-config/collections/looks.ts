import type { Look } from "../../lib/looks.ts";

export const LOOKS: Record<string, Look> = {
  projects: { eyebrow: "repo", cardFields: ["siteUrl", "branch", "lastChangedAt"] },
  "site-files": { calendar: "changedAt", eyebrow: "project", cardFields: ["liveUrl", "changedAt"] },
  "i18n-messages": { eyebrow: "catalog", cardFields: ["en", "ar"] },
  "gherkin-tests": { eyebrow: "project", figure: "scenarios", cardFields: ["path"] },
  "gherkin-tours": { eyebrow: "project", figure: "scenarios", cardFields: ["path"] },
  users: { eyebrow: "role", cardFields: ["email", "language"] },
};
