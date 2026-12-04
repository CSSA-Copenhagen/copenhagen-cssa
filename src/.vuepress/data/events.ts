import type { Locale } from "./locales";

export type EventStatus = "upcoming" | "past";

/** The `event:` block in the frontmatter of `<locale>/events/*.md`. */
export interface EventFrontmatter {
  status?: EventStatus;
  /** Display text for when the event takes place. */
  date?: string;
  location?: string;
  /** Shown as a registration button while the event is upcoming. */
  registrationUrl?: string;
  /** Only used for structured data; ISO date or date-time with offset. */
  startDate?: string | Date;
  endDate?: string | Date;
}

/** What the event cards need from each event page; stored in the page route meta. */
export interface EventSummary {
  locale: Locale;
  path: string;
  title: string;
  summary: string;
  publishedAt: string | null;
  status: EventStatus;
  category: string;
  date: string;
  location: string;
  cover: string | null;
}

export function formatPublicationDate(value: string, locale: Locale) {
  return new Intl.DateTimeFormat({ zh: "zh-CN", en: "en-GB", da: "da-DK" }[locale], {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${value.slice(0, 10)}T12:00:00Z`));
}
