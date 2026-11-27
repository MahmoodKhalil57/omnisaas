import { t } from "../i18n/index.ts";
import { connection, header, widgets } from "saastemlycrm-design-system/contracts";
import { homeHeader } from "../../transformers/views/home.ts";
import { home } from "../queries/home.ts";
import { words } from "../collections/shared.ts";

export const homePage = widgets({
  header: header({ rows: 2, data: home, format: homeHeader }),
  widgets: [
    connection({
      title: words(t("pages_home_home_page_widgets_0_title")),
      subhead: words(t("pages_home_home_page_widgets_0_subhead")),
      size: "m",
      rows: 4,
      format: () => ({ provider: "github", label: "GitHub" }),
    }),
    connection({
      title: words(t("pages_home_home_page_widgets_1_title")),
      subhead: words(t("pages_home_home_page_widgets_1_subhead")),
      size: "m",
      rows: 4,
      format: () => ({ provider: "cloudflare", label: "Cloudflare" }),
    }),
    {
      title: words(t("pages_home_home_page_widgets_2_title")),
      subhead: words(t("pages_home_home_page_widgets_2_subhead")),
      size: "full",
      rows: 6,
      collection: {
        collection: "projects",
        key: "projects",
        layout: "cards",
        columns: ["name", "repo", "siteUrl", "lastChangedAt"],
        sort: "name",
        hide: ["export", "around", "select"],
      },
    },
  ],
});
