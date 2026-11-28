import type { CollectionConfig } from "payload";
import type { At } from "saastemlycrm-design-system/contracts";

export const readOnlyCreate: At<CollectionConfig["access"], ["create"]> = () => false;

export const readOnlyUpdate: At<CollectionConfig["access"], ["update"]> = () => false;

export const readOnlyDelete: At<CollectionConfig["access"], ["delete"]> = () => false;
