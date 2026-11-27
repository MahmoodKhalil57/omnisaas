import type { Config } from "../../lib/config.ts";
import type { Endpoint } from "payload";

export const home: Config<Endpoint> = {
  path: "/home",
  method: "get",
  handler: "#endpoints.home.homeHandler",
};
