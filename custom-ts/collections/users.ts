import type { CollectionConfig } from "payload";
import type { At } from "saastemlycrm-design-system/contracts";

export const usersAccessCreate: At<CollectionConfig, ["access", "create"]> = () => false;

export const usersAccessDelete: At<CollectionConfig, ["access", "delete"]> = () => false;
