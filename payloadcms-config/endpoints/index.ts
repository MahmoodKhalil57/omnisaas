import type { Endpoint } from "payload";
import { home } from "./home.ts";
import { scanProjects } from "./scan.ts";

export const endpoints: Endpoint[] = [home, scanProjects];
