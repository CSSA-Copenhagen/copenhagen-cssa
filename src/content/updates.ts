import { locales, type LocalizedText } from "@/i18n/config";
import { readCollection, requireFields, type MarkdownItem } from "@/lib/markdown";

type AssociationUpdate = {
  id: string;
  publishedAt: string;
  title: LocalizedText;
  summary: LocalizedText;
  image: string;
  imageShape: "portrait" | "landscape" | "recruitment";
  coverTitle?: LocalizedText;
  href: string;
  external: boolean;
};

/**
 * News updates (学联动态) are Markdown files in src/content/updates/<id>/: index.zh.md, index.en.md
 * and index.da.md.
 * Only the YAML header is used. See docs/content-guide.md.
 */
const imageShapes = ["portrait", "landscape", "recruitment"];

/** The field in each language; a missing translation keeps the Chinese text. */
function localized({ files }: MarkdownItem, field: string): LocalizedText {
  return Object.fromEntries(
    locales.map((locale) => [locale, String(files[locale]?.data[field] ?? files.zh.data[field])]),
  ) as LocalizedText;
}

export const updates: AssociationUpdate[] = readCollection("updates").map((item) => {
  const { zh } = item.files;
  requireFields(zh, ["title", "summary", "publishedAt", "image", "imageShape", "href"]);
  if (!imageShapes.includes(String(zh.data.imageShape))) {
    throw new Error(`${zh.file}: "imageShape" must be ${imageShapes.join(", ")}`);
  }
  const href = String(zh.data.href);
  return {
    id: item.slug,
    publishedAt: String(zh.data.publishedAt),
    title: localized(item, "title"),
    summary: localized(item, "summary"),
    image: String(zh.data.image),
    imageShape: zh.data.imageShape as AssociationUpdate["imageShape"],
    ...(zh.data.coverTitle ? { coverTitle: localized(item, "coverTitle") } : {}),
    href,
    // Links to WeChat articles and other sites open in a new tab.
    external: /^https?:\/\//.test(href),
  };
});
