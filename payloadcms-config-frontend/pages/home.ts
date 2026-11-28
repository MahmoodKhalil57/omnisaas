import { t } from "../../lib/i18n.ts";
import { header, widgets } from "saastemlycrm-design-system/contracts";
import { homeHeader } from "../../transformers/views/home.ts";
import { home } from "../queries/home.ts";
import { words } from "../../lib/collections.ts";
import { connectionCard } from "../widgets/connections.ts";

export const homePage = widgets({
  header: header({ rows: 2, data: home, format: homeHeader }),
  widgets: [
    connectionCard({
      provider: "github",
      label: t("pages_home_github"),
      title: t("pages_home_home_page_widgets_0_title"),
      subhead: t("pages_home_home_page_widgets_0_subhead"),
    }),
    connectionCard({
      provider: "cloudflare",
      label: t("pages_home_cloudflare"),
      title: t("pages_home_home_page_widgets_1_title"),
      subhead: t("pages_home_home_page_widgets_1_subhead"),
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
