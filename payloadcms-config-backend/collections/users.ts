import type { Config } from "../../lib/config.ts";
import { t } from "../../lib/i18n.ts";
import type { CollectionConfig } from "payload";
import { words } from "../../lib/collections.ts";

export const Users: Config<CollectionConfig> = {
  slug: "users",
  labels: {
    singular: t("collections_users_users_labels_singular"),
    plural: t("collections_users_users_labels_plural"),
  },
  auth: true,
  admin: {
    useAsTitle: "name",
    hidden: true,
    description: t("collections_users_users_description"),
  },
  access: {
    read: "#lib.collections.loggedIn",
    create: "#backend.collections.users.usersAccessCreate",
    update: "#lib.collections.loggedIn",
    delete: "#backend.collections.users.usersAccessDelete",
  },
  fields: [
    {
      name: "name",
      type: "text",
      label: t("collections_users_users_name_label"),
      required: true,
      admin: {
        description: t("collections_users_users_name_description"),
        placeholder: t("collections_users_users_name_placeholder"),
      },
    },
    {
      name: "language",
      type: "select",
      label: t("collections_users_users_language_label"),
      defaultValue: "en",
      options: [
        { label: t("collections_users_users_language_options_en_label"), value: "en" },
        { label: t("collections_users_users_language_options_ar_label"), value: "ar" },
      ],
      admin: {
        position: "sidebar",
        description: t("collections_users_users_language_description"),
        placeholder: words(t("collections_users_users_language_placeholder")),
      },
    },
  ],
};
