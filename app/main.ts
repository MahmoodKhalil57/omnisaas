import "saastemlycrm-design-system/styles.css";
import { startDashboard } from "saastemlycrm-design-system/app";
import { startMockBackend } from "mock-runner/client";
import { desktopHost, hostConnectors } from "tauri-runner/client";
import config from "../src/config.ts";
import { mockHost } from "../src/mock/host.ts";
import { localUser } from "../src/seed.ts";

const host = desktopHost() ?? mockHost;
const ready = startMockBackend({ host });
void startDashboard({ config, autoSignIn: localUser, connectors: hostConnectors(host), ready });
