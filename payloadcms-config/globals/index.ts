import { shellGlobals } from "../shell.ts";
import { Workspace } from "./workspace.ts";

export const globals = [Workspace, ...shellGlobals];
