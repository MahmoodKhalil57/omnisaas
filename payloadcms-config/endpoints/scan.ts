import type { Config } from "../../lib/config.ts";
import type { Endpoint } from "payload";

export const scanProjects: Config<Endpoint> = {
  path: "/scan-projects",
  method: "post",
  handler: "#endpoints.scan.scanProjects",
};
