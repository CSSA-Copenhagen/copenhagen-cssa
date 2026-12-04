/**
 * VuePress site configuration. Theme appearance, navigation and locale text live in
 * `plume.config.ts`; this file holds options that plume.config.ts does not support.
 *
 * @see https://theme-plume.vuejs.press/config/intro/
 */
import { viteBundler } from "@vuepress/bundler-vite";
import { defineUserConfig } from "vuepress";
import { getDirname, path } from "vuepress/utils";
import { plumeTheme } from "vuepress-theme-plume";
import { site } from "./data/site";
import { dictionaries } from "./data/i18n";
import { cssaPlugin } from "./plugins/cssa";
import { llmsOptions } from "./plugins/llms";

const __dirname = getDirname(import.meta.url);

export default defineUserConfig({
  base: "/",
  // Images and videos live in the repository-level `public/` folder and are served as `/images/...`.
  public: path.resolve(__dirname, "../../public"),
  // The theme's language menus put the current language first; these keep the order of `locales`.
  alias: {
    "@theme/Nav/VPNavBarTranslations.vue": path.resolve(
      __dirname,
      "./components/VPNavBarTranslations.vue",
    ),
    "@theme/Nav/VPNavBarExtra.vue": path.resolve(__dirname, "./components/VPNavBarExtra.vue"),
    // Two-line title: short name, then the full name of the association in smaller text.
    "@theme/Nav/VPNavBarTitle.vue": path.resolve(__dirname, "./components/VPNavBarTitle.vue"),
  },
  head: [
    ["link", { rel: "icon", type: "image/jpeg", href: site.logo }],
    ["meta", { name: "application-name", content: dictionaries.zh.site.shortName }],
  ],
  locales: {
    "/zh/": {
      lang: "zh-CN",
      title: dictionaries.zh.site.shortName,
      description: dictionaries.zh.site.description,
    },
    "/en/": {
      lang: "en",
      title: dictionaries.en.site.shortName,
      description: dictionaries.en.site.description,
    },
    "/da/": {
      lang: "da",
      title: dictionaries.da.site.shortName,
      description: dictionaries.da.site.description,
    },
  },

  bundler: viteBundler(),
  shouldPrefetch: false,

  plugins: [cssaPlugin()],

  theme: plumeTheme({
    hostname: site.url,

    // Pages keep the URLs of the previous site; `plugins/cssa.ts` derives them from the file path.
    autoFrontmatter: false,

    editLink: false,
    lastUpdated: false,
    contributors: false,
    changelog: false,
    readingTime: false,

    plugins: {
      git: false,
    },

    // `llms.txt`, `llms-full.txt` and Markdown copies of the pages; see `plugins/llms.ts`.
    llmstxt: llmsOptions,

    /**
     * Local search. Plume has no Danish search texts, so Danish sets all of them.
     * @see https://theme-plume.vuejs.press/guide/features/content-search/
     */
    search: {
      provider: "local",
      locales: {
        "/zh/": { placeholder: "在网站中搜索", buttonText: "在网站中搜索" },
        "/en/": { placeholder: "Search this site", buttonText: "Search this site" },
        "/da/": {
          placeholder: "Søg på hjemmesiden",
          buttonText: "Søg på hjemmesiden",
          resetButtonTitle: "Nulstil søgning",
          backButtonTitle: "Luk søgning",
          noResultsText: "Ingen resultater for",
          searchIndexErrorText: "Søgeindekset kunne ikke indlæses.",
          noscriptText: "Søgning kræver JavaScript.",
          footer: {
            selectText: "for at vælge",
            selectKeyAriaLabel: "enter",
            navigateText: "for at navigere",
            navigateUpKeyAriaLabel: "pil op",
            navigateDownKeyAriaLabel: "pil ned",
            closeText: "for at lukke",
            closeKeyAriaLabel: "escape",
          },
        },
      },
    },

    /**
     * Markdown features, matching the ones used on Lucas's blog.
     * @see https://theme-plume.vuejs.press/config/markdown/
     */
    markdown: {
      /**
       * Iconify icons, all from the Lucide set. Icons in Markdown (`icon="lucide:…"` on cards and
       * buttons) are found automatically; the ones below are used inside the custom components.
       * With `@iconify/json` installed they are bundled at build time, otherwise loaded at runtime.
       */
      icon: {
        provider: "iconify",
        preload: [
          "lucide:arrow-left",
          "lucide:arrow-up-right",
          "lucide:book-open",
          "lucide:calendar-days",
          "lucide:chevron-right",
          "lucide:heart-handshake",
          "lucide:map-pin",
          "lucide:sparkles",
          "lucide:users-round",
        ],
      },
      field: true, // ::: field-group / ::: field
      table: true, // ::: table
      collapse: true, // ::: collapse
      timeline: true, // ::: timeline
      qrcode: true, // @[qrcode](text)
      bilibili: true, // @[bilibili](bvid)
      youtube: true, // @[youtube](id)
      pdf: true, // @[pdf](/file.pdf)
      mermaid: true, // ```mermaid
      echarts: true, // ::: echarts
      chartjs: true, // ::: chartjs
      image: {
        lazyload: true,
      },
    },
  }),
});
