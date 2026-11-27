import { query } from "saastemlycrm-design-system/contracts";
import type { Home } from "../endpoints/home.ts";

export const home = query.endpoint<Home>("/home");
