import { themeData } from "@internal/themePlumeData";
import { h } from "vue";
import { defineClientConfig } from "vuepress/client";
import { Layout } from "vuepress-theme-plume/client";
import EventCards from "./components/EventCards.vue";
import EventInfo from "./components/EventInfo.vue";
import GuideChapters from "./components/GuideChapters.vue";
import HomeGuideBanner from "./components/HomeGuideBanner.vue";
import HomeQuickLinks from "./components/HomeQuickLinks.vue";
import HomeSection from "./components/HomeSection.vue";
import HomeVideoBanner from "./components/HomeVideoBanner.vue";
import InfoPanel from "./components/InfoPanel.vue";
import PageIntro from "./components/PageIntro.vue";
import WechatCopy from "./components/WechatCopy.vue";
import "./styles/theme.css";

// The theme always adds a root `/` locale with English defaults, which made the language menu
// list English twice. The site only has /zh/, /en/ and /da/, so drop it before the theme reads it.
delete themeData.locales?.["/"];

export default defineClientConfig({
  enhance({ app }) {
    // Usable in Markdown (`<EventCards />`, `<WechatCopy value="..." />`) and as a home section type.
    app.component("EventCards", EventCards);
    app.component("WechatCopy", WechatCopy);
    app.component("HomeVideoBanner", HomeVideoBanner);
    // Home page layout: `HomeQuickLinks` is a section type, the others wrap Markdown in README.md.
    app.component("HomeQuickLinks", HomeQuickLinks);
    app.component("HomeSection", HomeSection);
    app.component("HomeGuideBanner", HomeGuideBanner);
    // Inner pages use the home layout too: `PageIntro` is a section type, the others wrap Markdown.
    app.component("PageIntro", PageIntro);
    app.component("InfoPanel", InfoPanel);
    app.component("GuideChapters", GuideChapters);
  },
  layouts: {
    Layout: h(Layout, null, {
      "doc-content-before": () => h(EventInfo),
    }),
  },
});
