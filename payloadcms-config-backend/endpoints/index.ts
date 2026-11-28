import type { Endpoint } from "payload";
import type { Config } from "../../lib/config.ts";
import { scanProjects } from "./scan.ts";

export const endpoints: Config<Endpoint>[] = [scanProjects];
