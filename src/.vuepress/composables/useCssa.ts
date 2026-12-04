import { computed } from "vue";
import { useRouteLocale, useRoutes } from "vuepress/client";
import { dictionaries } from "../data/i18n";
import { defaultLocale, isLocale, type Locale } from "../data/locales";
import type { EventSummary } from "../data/events";

/** Current locale and its dictionary. */
export function useCssa() {
  const routeLocale = useRouteLocale();
  const locale = computed<Locale>(() => {
    const value = routeLocale.value.replace(/\//g, "");
    return isLocale(value) ? value : defaultLocale;
  });
  const t = computed(() => dictionaries[locale.value]);
  return { locale, t };
}

/** Event pages of the current locale, newest publication first; undated events go last. */
export function useEvents() {
  const routes = useRoutes();
  const { locale } = useCssa();
  return computed(() =>
    Object.values(routes.value)
      .map((route) => (route.meta as { cssaEvent?: EventSummary }).cssaEvent)
      .filter((event): event is EventSummary => event?.locale === locale.value)
      .sort((a, b) => {
        if (!a.publishedAt || !b.publishedAt) return a.publishedAt ? -1 : b.publishedAt ? 1 : 0;
        return b.publishedAt.localeCompare(a.publishedAt);
      }),
  );
}
