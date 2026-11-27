import "saastemlycrm-design-system/styles.css";
import { startDashboard } from "saastemlycrm-design-system/app";
import { startMockBackend } from "mock-runner/client";
import config from "../src/config.ts";
import { localUser } from "../src/seed.ts";
import { desktopConnectors, desktopHost } from "tauri-runner/client";

const ready = startMockBackend({ host: desktopHost() });
void startDashboard({ config, autoSignIn: localUser, connectors: desktopConnectors(), ready });
