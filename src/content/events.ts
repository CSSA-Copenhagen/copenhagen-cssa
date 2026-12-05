import type { AssociationEvent } from "@/types/content";
import type { Locale } from "@/i18n/config";
import { readCollection, requireFields } from "@/lib/markdown";

/**
 * Events are Markdown files in src/content/events/<slug>/: index.zh.md, index.en.md and index.da.md.
 * index.zh.md also holds the shared fields (status, dates, images, links). See docs/content-guide.md.
 */
const translatedFields = ["title", "category", "date", "location", "summary"] as const;

type Translation = NonNullable<AssociationEvent["translations"]>["en"];

export const events: AssociationEvent[] = readCollection("events")
  .map(({ slug, files }) => {
    const { zh } = files;
    requireFields(zh, ["status", "number", ...translatedFields]);
    if (zh.data.status !== "upcoming" && zh.data.status !== "past") {
      throw new Error(`${zh.file}: "status" must be upcoming or past`);
    }

    const translations: AssociationEvent["translations"] = {};
    for (const locale of ["en", "da"] as const) {
      const file = files[locale];
      if (!file) continue;
      requireFields(file, translatedFields);
      // Fields left out of index.en.md / index.da.md keep the Chinese value, as before.
      const fields = [...translatedFields, "schedule"].filter((key) => key in file.data);
      translations[locale] = {
        ...Object.fromEntries(fields.map((key) => [key, file.data[key]])),
        ...(file.html.trim() ? { bodyHtml: file.html } : {}),
      } as Translation;
    }

    return {
      image: null,
      registrationUrl: null,
      publishedAt: null,
      sourceUrl: null,
      ...zh.data,
      number: String(zh.data.number).padStart(2, "0"),
      slug,
      bodyHtml: zh.html,
      translations,
    } as AssociationEvent;
  })
  .sort((left, right) => left.number.localeCompare(right.number));

export function getEvents(locale: Locale): AssociationEvent[] {
  return events.map((event) => ({
    ...event,
    ...(locale === "zh" ? {} : event.translations?.[locale]),
  }));
}
