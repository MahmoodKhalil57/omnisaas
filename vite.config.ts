import { defineProject } from "saastemlycrm-design-system/project";
import mockBackend from "mock-runner/vite";
import { testRunner } from "test-runner/vite";
import { impactCoverage } from "test-runner/impact";
import { playwright } from "vite-plus/test/browser-playwright";

export default defineProject({
  root: import.meta.dirname,
  base: "/omnisaas/",
  properNouns: ["OmniSaaS", "Golden Sea", "GitHub"],
  apps: { desktop: "dist-desktop" },
  backend: ({ banner, mode }) => mockBackend({ banner, precache: mode !== "desktop" }),
  clients: ["tauri-runner/client", "mock-runner/client"],
  test: { projects: testRunner({ playwright }), coverage: impactCoverage() },
});
