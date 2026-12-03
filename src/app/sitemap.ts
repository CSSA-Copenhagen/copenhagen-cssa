import type { MetadataRoute } from "next";
import { events } from "@/content/events";
import { localePath, locales } from "@/i18n/config";
import { absoluteUrl, languageAlternates } from "@/lib/seo";

const pagePaths = ["/", "/about", "/events", "/guide", "/join", "/contact"];

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [...pagePaths, ...events.map((event) => `/events/${event.slug}`)];
  return paths.flatMap((path) =>
    locales.map((locale) => ({
      url: absoluteUrl(localePath(locale, path)),
      alternates: { languages: languageAlternates(path, absoluteUrl) },
    })),
  );
}
