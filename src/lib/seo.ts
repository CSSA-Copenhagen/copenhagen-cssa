import type { Metadata } from "next";
import { site } from "@/content/site";
import { defaultLocale, htmlLanguages, localePath, locales, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries/zh";
import type { AssociationEvent } from "@/types/content";

const openGraphLocales: Record<Locale, string> = { zh: "zh_CN", en: "en_GB", da: "da_DK" };

export function absoluteUrl(path: string) {
  return new URL(path, site.url).toString();
}

export function languageAlternates(
  path = "/",
  toUrl: (value: string) => string = (value) => value,
) {
  const languages: Record<string, string> = {};
  for (const locale of locales) languages[htmlLanguages[locale]] = toUrl(localePath(locale, path));
  languages["x-default"] = toUrl(localePath(defaultLocale, path));
  return languages;
}

export function homeTitle(copy: Dictionary) {
  return `${copy.site.shortName} | ${site.abbreviation}`;
}

type PageMetadataOptions = {
  locale: Locale;
  copy: Dictionary;
  path?: string;
  title?: string;
  description: string;
  image?: { url: string; alt: string };
};

export function pageMetadata({
  locale,
  copy,
  path = "/",
  title,
  description,
  image = { url: site.hero.poster, alt: copy.home.heroImage },
}: PageMetadataOptions): Metadata {
  const url = localePath(locale, path);
  return {
    ...(title ? { title } : {}),
    description,
    alternates: { canonical: url, languages: languageAlternates(path) },
    openGraph: {
      type: "website",
      url,
      siteName: copy.site.shortName,
      title: title ? `${title} | ${copy.site.shortName}` : homeTitle(copy),
      description,
      locale: openGraphLocales[locale],
      alternateLocale: locales
        .filter((item) => item !== locale)
        .map((item) => openGraphLocales[item]),
      images: [image],
    },
  };
}

export function organizationJsonLd(locale: Locale, copy: Dictionary) {
  const home = absoluteUrl(localePath(locale));
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${site.url}/#organization`,
        name: copy.site.fullName,
        alternateName: [copy.site.shortName, site.abbreviation],
        url: home,
        logo: absoluteUrl(site.logo),
        email: site.email,
        description: copy.site.introduction,
      },
      {
        "@type": "WebSite",
        "@id": `${site.url}/#website`,
        name: copy.site.shortName,
        alternateName: [copy.site.fullName, site.abbreviation],
        url: home,
        inLanguage: htmlLanguages[locale],
        publisher: { "@id": `${site.url}/#organization` },
      },
    ],
  };
}

export function eventJsonLd(locale: Locale, copy: Dictionary, event: AssociationEvent) {
  if (!event.startDate) return null;
  return {
    "@context": "https://schema.org",
    "@type": "Event",
    name: event.title,
    description: event.summary,
    startDate: event.startDate,
    ...(event.endDate ? { endDate: event.endDate } : {}),
    location: { "@type": "Place", name: event.location, address: event.location },
    ...(event.image ? { image: [absoluteUrl(event.image)] } : {}),
    url: absoluteUrl(localePath(locale, `/events/${event.slug}`)),
    inLanguage: htmlLanguages[locale],
    organizer: {
      "@type": "Organization",
      name: copy.site.fullName,
      url: absoluteUrl(localePath(locale)),
    },
  };
}
