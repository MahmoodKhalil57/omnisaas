import type { ViewEndpoint } from "saastemlycrm-design-system/payload";
import type { FrontendConfig } from "../../lib/config.ts";
import { home } from "./home.ts";

export const endpoints: FrontendConfig<ViewEndpoint>[] = [home];
