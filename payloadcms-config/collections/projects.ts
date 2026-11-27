import { t } from "../i18n/index.ts";
import type { CollectionConfig } from "payload";
import { field, transform } from "saastemlycrm-design-system/payload";
import * as validators from "../../validators/projects.ts";
import { loggedIn } from "./shared.ts";

type Row = Record<string, unknown>;

const PROJECTS = t("collections_projects_projects");

export const Projects: CollectionConfig = {
  slug: "projects",
  labels: { singular: t("collections_projects_projects_labels_singular"), plural: PROJECTS },
  admin: {
    useAsTitle: "name",
    defaultColumns: ["name", "repo", "siteUrl", "lastChangedAt"],
    group: PROJECTS,
    description: t("collections_projects_projects_description"),
  },
  access: { read: loggedIn, create: loggedIn, update: loggedIn, delete: loggedIn },
  fields: [
    {
      name: "name",
      type: "text",
      label: t("collections_projects_projects_name_label"),
      required: true,
      unique: true,
      admin: {
        description: t("collections_projects_projects_name_description"),
        placeholder: t("collections_projects_projects_name_placeholder"),
      },
    },
    {
      type: "row",
      fields: [
        {
          name: "repo",
          type: "text",
          label: t("collections_projects_projects_1_repo_label"),
          required: true,
          validate: field(validators.repo),
          hooks: { beforeValidate: [transform(validators.repo)] },
          admin: {
            description: t("collections_projects_projects_1_repo_description"),
            placeholder: t("collections_projects_projects_1_repo_placeholder"),
          },
        },
        {
          name: "branch",
          type: "text",
          label: t("collections_projects_projects_1_branch_label"),
          required: true,
          defaultValue: "main",
          admin: {
            description: t("collections_projects_projects_1_branch_description"),
            placeholder: t("collections_projects_projects_1_branch_placeholder"),
          },
        },
      ],
    },
    {
      name: "siteUrl",
      type: "text",
      label: t("collections_projects_projects_site_url_label"),
      required: true,
      validate: field(validators.siteUrl),
      hooks: { beforeValidate: [transform(validators.siteUrl)] },
      admin: {
        description: t("collections_projects_projects_site_url_description"),
        placeholder: t("collections_projects_projects_site_url_placeholder"),
      },
    },
    {
      name: "folder",
      type: "text",
      label: t("collections_projects_projects_folder_label"),
      admin: {
        readOnly: true,
        position: "sidebar",
        description: t("collections_projects_projects_folder_description"),
      },
    },
    {
      name: "lastChangedAt",
      type: "date",
      label: t("collections_projects_projects_last_changed_at_label"),
      admin: {
        readOnly: true,
        position: "sidebar",
        date: { pickerAppearance: "dayAndTime" },
        description: t("collections_projects_projects_last_changed_at_description"),
      },
    },
  ],
};

export const SiteFiles: CollectionConfig = {
  slug: "site-files",
  labels: {
    singular: t("collections_projects_site_files_labels_singular"),
    plural: t("collections_projects_site_files_labels_plural"),
  },
  upload: true,
  admin: {
    useAsTitle: "path",
    defaultColumns: ["path", "project", "changedAt"],
    group: PROJECTS,
    description: t("collections_projects_site_files_description"),
  },
  access: { read: loggedIn, create: () => false, update: () => false, delete: () => false },
  hooks: {
    afterRead: [
      ({ doc }: { doc: Row }) => {
        if (typeof doc.liveUrl === "string" && doc.liveUrl) doc.url = doc.liveUrl;
        return doc;
      },
    ],
  },
  fields: [
    {
      name: "path",
      type: "text",
      label: t("collections_projects_site_files_path_label"),
      required: true,
      admin: {
        readOnly: true,
        description: t("collections_projects_site_files_path_description"),
      },
    },
    {
      name: "project",
      type: "relationship",
      relationTo: "projects",
      label: t("collections_projects_site_files_project_label"),
      required: true,
      index: true,
      admin: { readOnly: true, description: t("collections_projects_site_files_project_description") },
    },
    {
      name: "liveUrl",
      type: "text",
      label: t("collections_projects_site_files_live_url_label"),
      admin: {
        readOnly: true,
        description: t("collections_projects_site_files_live_url_description"),
      },
    },
    {
      name: "changedAt",
      type: "date",
      label: t("collections_projects_site_files_changed_at_label"),
      admin: {
        readOnly: true,
        position: "sidebar",
        date: { pickerAppearance: "dayAndTime" },
        description: t("collections_projects_site_files_changed_at_description"),
      },
    },
  ],
};
