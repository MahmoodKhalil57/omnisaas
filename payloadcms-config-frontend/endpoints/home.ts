import type { ViewEndpoint } from "saastemlycrm-design-system/payload";
import type { FrontendConfig } from "../../lib/config.ts";

export const home: FrontendConfig<ViewEndpoint> = {
  path: "/home",
  method: "get",
  handler: "#frontend.endpoints.home.homeHandler",
};
