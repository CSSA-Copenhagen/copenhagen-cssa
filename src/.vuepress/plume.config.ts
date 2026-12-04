/**
 * Theme appearance, navigation and locale text. Changes here hot-reload.
 *
 * @see https://theme-plume.vuejs.press/config/theme/
 */
import { defineCollection, defineNavbarConfig, defineThemeConfig } from "vuepress-theme-plume";
import { site } from "./data/site";
import { dictionaries } from "./data/i18n";
import { localePath, locales, languageNames, type Locale } from "./data/locales";

/** Top navigation of each language. */
function navbar(locale: Locale) {
  const nav = dictionaries[locale].nav;
  return defineNavbarConfig([
    { text: nav.home, link: localePath(locale) },
    { text: nav.about, link: localePath(locale, "/about") },
    { text: nav.events, link: localePath(locale, "/events") },
    { text: nav.guide, link: localePath(locale, "/guide") },
    { text: nav.join, link: localePath(locale, "/join") },
    { text: nav.contact, link: localePath(locale, "/contact") },
  ]);
}

/**
 * Events are a post collection: `<locale>/events/*.md`. The list at `/<locale>/events/` is
 * `events/README.md`, which shows the `<EventCards />` component instead of the theme list.
 */
function eventCollection(locale: Locale) {
  return defineCollection({
    type: "post",
    dir: "events",
    exclude: ["README.md"],
    title: dictionaries[locale].nav.events,
    link: localePath(locale, "/events"),
    postList: false,
    tags: false,
    archives: false,
    categories: false,
  });
}

function footer(locale: Locale) {
  const copy = dictionaries[locale];
  const credit = `<a href="${site.hero.sourceUrl}" target="_blank" rel="noreferrer">${site.hero.credit}</a>`;
  return {
    message: copy.footer.tagline,
    copyright: `© ${new Date().getFullYear()} ${site.abbreviation} · ${copy.site.fullName} · ${copy.footer.credit}：${credit}`,
  };
}

function notFound(locale: Locale) {
  const text = dictionaries[locale].notFound;
  return { code: 404, title: text.title, quote: text.description, linkText: text.back };
}

const localeOptions = Object.fromEntries(
  locales.map((locale) => [
    `/${locale}/`,
    {
      selectLanguageName: languageNames[locale],
      selectLanguageText: dictionaries[locale].a11y.language,
      skipToContentLabel: dictionaries[locale].a11y.skip,
      mobileNavLabel: dictionaries[locale].a11y.mobileNav,
      homeText: dictionaries[locale].nav.home,
      navbar: navbar(locale),
      collections: [eventCollection(locale)],
      footer: footer(locale),
      notFound: notFound(locale),
    },
  ]),
);

// Danish is not a built-in theme language, so translate the theme labels shown on article pages.
Object.assign(localeOptions["/da/"], {
  outlineLabel: "På denne side",
  returnToTopLabel: "Til toppen",
  sidebarMenuLabel: "Menu",
  closeLabel: "Luk",
  printLabel: "Udskriv",
  prevPageLabel: "Forrige side",
  nextPageLabel: "Næste side",
  openNewWindowText: "(åbner i et nyt vindue)",
});

export default defineThemeConfig({
  logo: site.logo,
  appearance: true,
  aside: true,
  outline: [2, 3],
  prevPage: false,
  nextPage: false,
  createTime: true,
  linkPreview: false,
  copyright: false,
  transition: { page: true, postList: false, appearance: false },
  locales: localeOptions,
});
