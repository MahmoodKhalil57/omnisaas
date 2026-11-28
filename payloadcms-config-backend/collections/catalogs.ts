import type { Config } from "../../lib/config.ts";
import { t } from "../../lib/i18n.ts";
import type { CollectionConfig } from "payload";

export const PROJECTS = t("collections_catalogs_projects");
export const READ_ONLY: Config<CollectionConfig["access"]> = {
  read: "#lib.collections.loggedIn",
  create: "#backend.collections.catalogs.readOnlyCreate",
  update: "#backend.collections.catalogs.readOnlyUpdate",
  delete: "#backend.collections.catalogs.readOnlyDelete",
};

export const project = {
  name: "project",
  type: "relationship" as const,
  relationTo: "projects",
  label: t("collections_catalogs_project_label"),
  required: true,
  index: true,
  admin: { readOnly: true, description: t("collections_catalogs_project_description") },
};

export const features = (tours: boolean): Config<CollectionConfig> => ({
  slug: tours ? "gherkin-tours" : "gherkin-tests",
  labels: tours
    ? {
        singular: t("collections_catalogs_features_labels_singular"),
        plural: t("collections_catalogs_features_labels_plural"),
      }
    : {
        singular: t("collections_catalogs_features_labels_singular_2"),
        plural: t("collections_catalogs_features_labels_plural_2"),
      },
  admin: {
    useAsTitle: "feature",
    defaultColumns: ["feature", "scenarios", "path", "project"],
    group: PROJECTS,
    description: tours
      ? t("collections_catalogs_features_description")
      : t("collections_catalogs_features_description_2"),
  },
  access: READ_ONLY,
  fields: [
    {
      name: "feature",
      type: "text",
      label: t("collections_catalogs_features_feature_label"),
      required: true,
      admin: { readOnly: true, description: t("collections_catalogs_features_feature_description") },
    },
    {
      name: "scenarios",
      type: "number",
      label: t("collections_catalogs_features_scenarios_label"),
      admin: { readOnly: true, description: t("collections_catalogs_features_scenarios_description") },
    },
    {
      name: "path",
      type: "text",
      label: t("collections_catalogs_features_path_label"),
      admin: {
        readOnly: true,
        position: "sidebar",
        description: t("collections_catalogs_features_path_description"),
      },
    },
    {
      name: "text",
      type: "textarea",
      label: t("collections_catalogs_features_text_label"),
      admin: { readOnly: true, rows: 16, description: t("collections_catalogs_features_text_description") },
    },
    project,
  ],
});

export const I18nMessages: Config<CollectionConfig> = {
  slug: "i18n-messages",
  labels: {
    singular: t("collections_catalogs_i18n_messages_labels_singular"),
    plural: t("collections_catalogs_i18n_messages_labels_plural"),
  },
  admin: {
    useAsTitle: "key",
    defaultColumns: ["key", "en", "ar", "catalog", "project"],
    group: PROJECTS,
    description: t("collections_catalogs_i18n_messages_description"),
  },
  access: READ_ONLY,
  fields: [
    {
      name: "key",
      type: "text",
      label: t("collections_catalogs_i18n_messages_key_label"),
      required: true,
      admin: { readOnly: true, description: t("collections_catalogs_i18n_messages_key_description") },
    },
    {
      name: "en",
      type: "textarea",
      label: t("collections_catalogs_i18n_messages_en_label"),
      admin: { readOnly: true, description: t("collections_catalogs_i18n_messages_en_description") },
    },
    {
      name: "ar",
      type: "textarea",
      label: t("collections_catalogs_i18n_messages_ar_label"),
      admin: { readOnly: true, description: t("collections_catalogs_i18n_messages_ar_description") },
    },
    {
      name: "catalog",
      type: "text",
      label: t("collections_catalogs_i18n_messages_catalog_label"),
      admin: {
        readOnly: true,
        position: "sidebar",
        description: t("collections_catalogs_i18n_messages_catalog_description"),
      },
    },
    project,
  ],
};

export const GherkinTests = features(false);
export const GherkinTours = features(true);
