import { query } from "saastemlycrm-design-system/contracts";
import type { Home } from "../../validators/home.ts";

export const home = query.endpoint<Home>("/home");
