import type { Endpoint } from "payload";
import type { Config } from "../../lib/config.ts";
import { home } from "./home.ts";
import { scanProjects } from "./scan.ts";

export const endpoints: Config<Endpoint>[] = [home, scanProjects];
