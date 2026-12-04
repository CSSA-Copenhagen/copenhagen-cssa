<script setup lang="ts">
/**
 * Layout wrapper for a home page section written in Markdown. Leave a blank line after the opening
 * tag and before the closing tag so the content is parsed as Markdown:
 *
 * ```md
 * <HomeSection layout="band" cards="media">
 *
 * ## 标题
 *
 * 一句说明。
 *
 * …卡片、组件或图片…
 *
 * [查看全部](/zh/events/)
 *
 * </HomeSection>
 * ```
 *
 * - The paragraph right after the `##` heading is the section description.
 * - A last paragraph that holds only a link is placed next to the heading.
 * - `layout`: `split` puts the heading on the left and the content on the right; `band` adds a full
 *   width soft background; `strip` is a full width row with the heading and a button-like link.
 *   `duo` places the top level blocks in two columns; wrap a column in `<div>` (with blank lines
 *   inside) to keep its blocks together. Inside a column, `文字 {.eyebrow}` marks a small label.
 * - `cards`: `media` shows the first image of each card at the top; `team` shows member cards with a
 *   photo placeholder, in the order role, name, university.
 * - `label`: small text above the heading.
 */
defineProps<{
  layout?: "split" | "band" | "strip" | "duo";
  cards?: "media" | "team";
  label?: string;
}>();
</script>

<template>
  <section
    class="home-section"
    :class="[
      layout && `home-section--${layout}`,
      cards && `home-section--${cards}`,
      label && 'home-section--labeled',
    ]"
  >
    <p v-if="label" class="home-section__label">{{ label }}</p>
    <slot />
  </section>
</template>

<style scoped>
/* Heading row: title and description on the left, the "view all" link on the right. */
.home-section {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  column-gap: 28px;
  margin: 40px 0;
}

.home-section:first-child {
  margin-top: 0;
}

.home-section > :deep(*) {
  grid-column: 1 / -1;
  min-width: 0;
}

.home-section :deep(> h2) {
  grid-row: 1;
  grid-column: 1;
  margin: 0;
  padding: 0;
  border-top: 0;
  font-size: clamp(1.75rem, 3vw, 2.5rem);
  line-height: 1.4;
}

.home-section :deep(> h2 + p) {
  grid-row: 2;
  grid-column: 1;
  margin: 12px 0 0;
  color: var(--vp-c-text-2);
}

.home-section :deep(> h2 ~ :nth-child(3)) {
  margin-top: 32px;
}

.home-section :deep(> p:last-child:has(> a:only-child)) {
  grid-row: 1 / 3;
  grid-column: 2;
  align-self: end;
  margin: 0;
  white-space: nowrap;
}

.home-section :deep(> p:last-child > a:only-child) {
  font-weight: 500;
  text-decoration: none;
}

.home-section :deep(> p:last-child > a:only-child)::after {
  content: " ↗";
}

/* Small label above the heading; the heading row moves down by one. */
.home-section__label,
.home-section :deep(.eyebrow) {
  display: flex;
  gap: 10px;
  align-items: center;
  margin: 0 0 12px;
  color: var(--vp-c-brand-1);
  font-size: 0.75rem;
  font-weight: 600;
  line-height: 1.6;
}

.home-section__label::before {
  content: "";
  width: 20px;
  height: 1px;
  background-color: currentcolor;
}

.home-section__label {
  grid-row: 1;
  grid-column: 1;
}

.home-section--labeled :deep(> h2) {
  grid-row: 2;
}

.home-section--labeled :deep(> h2 + p) {
  grid-row: 3;
}

.home-section--labeled :deep(> h2 ~ :nth-child(3)) {
  margin-top: 12px;
}

.home-section--labeled :deep(> h2 ~ :nth-child(4)) {
  margin-top: 32px;
}

.home-section--labeled :deep(> p:last-child:has(> a:only-child)) {
  grid-row: 1 / 4;
}

/* Welcome: heading on the left, text on the right. */
.home-section--split {
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.04fr);
  column-gap: 110px;
  margin: 56px 0 88px;
}

.home-section--split :deep(> h2) {
  grid-row: 1 / span 20;
  font-size: clamp(2rem, 3.4vw, 3rem);
  line-height: 1.55;
}

.home-section--split > :deep(:not(h2)) {
  grid-column: 2;
}

.home-section--split :deep(> h2 + p) {
  grid-row: auto;
  grid-column: 2;
  margin-top: 0;
  padding-top: 32px;
  line-height: 2.1;
}

.home-section--split :deep(> p:last-child:has(> a:only-child)) {
  grid-row: auto;
  grid-column: 2;
  margin-top: 8px;
}

/* Label and heading share the first cell of the left column, so the text column is not pushed. */
.home-section--split.home-section--labeled :deep(> h2) {
  align-self: start;
  margin-top: 2.25rem;
}

.home-section--split > .home-section__label {
  grid-row: 1;
  grid-column: 1;
  align-self: start;
}

.home-section--split.home-section--labeled :deep(> h2 + p) {
  grid-row: auto;
  margin-top: 0;
}

.home-section--split.home-section--labeled :deep(> p:last-child:has(> a:only-child)) {
  grid-row: auto;
}

/* Two columns of blocks, e.g. text next to a card, or two lists. */
.home-section--duo {
  grid-template-columns: repeat(2, minmax(0, 1fr));
  column-gap: 64px;
  align-items: center;
}

.home-section--duo > :deep(*) {
  grid-column: auto;
}

/* Two text columns start at the same height; text next to a card is centered on it. */
.home-section--duo > :deep(div:has(+ div)),
.home-section--duo > :deep(div + div) {
  align-self: start;
}

.home-section--duo > :deep(div > :first-child),
.home-section--duo > :deep(div > .eyebrow + h2) {
  margin-top: 0;
}

.home-section--duo :deep(h2) {
  margin: 0 0 20px;
  padding: 0;
  border-top: 0;
}

.home-section--duo :deep(.eyebrow + h2) {
  font-size: clamp(1.75rem, 3vw, 2.5rem);
  line-height: 1.4;
}

/* Full width soft background, the content stays in the page column. */
.home-section--band,
.home-section--strip {
  padding: 72px 0;
  background-color: var(--vp-c-bg-soft);
  box-shadow: 0 0 0 100vmax var(--vp-c-bg-soft);
  clip-path: inset(0 -100vmax);
}

.home-section--band {
  margin: 88px 0;
}

/* Contact: one row with the heading and an outlined button. */
.home-section--strip {
  align-items: center;
  margin: 88px 0 -48px;
  padding: 48px 0;
}

.home-section--strip :deep(> h2) {
  grid-row: auto;
  font-size: clamp(1.35rem, 2.4vw, 1.75rem);
  font-weight: 500;
}

.home-section--strip :deep(> p:last-child:has(> a:only-child)) {
  grid-row: auto;
  align-self: center;
}

.home-section--strip.home-section--labeled :deep(> p:last-child:has(> a:only-child)) {
  grid-row: 1 / 4;
}

.home-section--strip :deep(> p:last-child > a:only-child) {
  display: inline-block;
  padding: 10px 24px;
  border: 1px solid var(--vp-c-brand-1);
  border-radius: 4px;
  transition: background-color var(--vp-t-color);
}

.home-section--strip :deep(> p:last-child > a:only-child:hover) {
  background-color: var(--vp-c-brand-soft);
}

/* Event cards: three columns in the page width. */
.home-section :deep(.event-cards__grid) {
  grid-template-columns: repeat(auto-fill, minmax(min(100%, 300px), 1fr));
}

/* Media cards: the first image fills the top of the card, the card title follows it. */
.home-section--media :deep(.vp-card-grid) {
  gap: 28px;
}

.home-section--media :deep(.vp-card-wrapper) {
  gap: 12px;
  padding: 0 28px 28px;
  overflow: hidden;
  border-radius: 4px;
  box-shadow: none;
}

.home-section--media :deep(.vp-card-wrapper .body) {
  display: contents;
}

.home-section--media :deep(.vp-card-wrapper .body > *) {
  order: 3;
  margin: 0;
}

.home-section--media :deep(.vp-card-wrapper .body > p:has(> img:only-child)) {
  position: relative;
  order: 0;
  aspect-ratio: 565 / 310;
  margin: 0 -28px 16px;
  background-color: var(--vp-c-bg-soft);
}

.home-section--media :deep(.vp-card-wrapper .body > p > img:only-child) {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  margin: 0;
  object-fit: contain;
}

/* In news cards (image, date, summary, link) the date sits above the title. */
.home-section--media :deep(.vp-card-wrapper .body > p:has(> img:only-child) + p:nth-last-child(3)) {
  order: 1;
  color: var(--vp-c-text-3);
  font-size: 0.8125rem;
}

.home-section--media :deep(.vp-card-wrapper .title) {
  order: 2;
}

.home-section--media :deep(.vp-card-wrapper .body > p:not(:has(img))) {
  color: var(--vp-c-text-2);
  font-size: 0.875rem;
  line-height: 1.9;
}

.home-section--media :deep(.vp-card-wrapper .body > p:last-child:has(> a:only-child)) {
  margin-top: 8px;
  font-size: 0.875rem;
  font-weight: 500;
}

.home-section--media :deep(.vp-card-wrapper .body > p:last-child > a:only-child) {
  text-decoration: none;
}

/* Team cards: four columns, photo placeholder, then role, name and university. */
.home-section--team :deep(.vp-card-grid) {
  grid-template-columns: repeat(4, minmax(0, 1fr)) !important;
  gap: 28px;
}

.home-section--team :deep(.vp-card-wrapper) {
  gap: 4px;
  padding: 0;
  border: 0;
  box-shadow: none;
  position: relative;
}

.home-section--team :deep(.vp-card-wrapper)::before {
  content: "";
  aspect-ratio: 1 / 1.15;
  margin-bottom: 13px;
  background-color: var(--vp-c-bg-soft);
}

/* Person outline, centered on the photo area. */
.home-section--team :deep(.vp-card-wrapper)::after {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  aspect-ratio: 1 / 1.15;
  background-color: var(--vp-c-text-3);
  opacity: 0.5;
  mask: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none' stroke='black' stroke-width='1'%3E%3Ccircle cx='12' cy='8' r='5'/%3E%3Cpath d='M20 21a8 8 0 0 0-16 0'/%3E%3C/svg%3E")
    center / 46px no-repeat;
}

.home-section--team :deep(.vp-card-wrapper .body) {
  display: contents;
}

.home-section--team :deep(.vp-card-wrapper .body > *) {
  order: 3;
  margin: 0;
  color: var(--vp-c-text-3);
  font-size: 0.8125rem;
}

.home-section--team :deep(.vp-card-wrapper .body > :first-child) {
  order: 1;
  color: var(--vp-c-brand-1);
  font-size: 0.75rem;
}

.home-section--team :deep(.vp-card-wrapper .title) {
  order: 2;
  font-size: 1.0625rem;
  font-weight: 500;
}

@media (max-width: 1100px) {
  .home-section--split {
    column-gap: 60px;
  }
}

@media (max-width: 959px) {
  .home-section--team :deep(.vp-card-grid) {
    grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
    gap: 32px 24px;
  }
}

@media (max-width: 767px) {
  .home-section,
  .home-section--split,
  .home-section--duo {
    grid-template-columns: minmax(0, 1fr);
    margin: 56px 0;
  }

  .home-section--split :deep(> h2),
  .home-section--split > :deep(:not(h2)),
  .home-section :deep(> p:last-child:has(> a:only-child)) {
    grid-row: auto;
    grid-column: 1;
  }

  .home-section--split :deep(> h2 + p) {
    grid-column: 1;
    padding-top: 24px;
  }

  .home-section--split.home-section--labeled :deep(> h2) {
    margin-top: 0;
  }

  .home-section--labeled :deep(> p:last-child:has(> a:only-child)),
  .home-section--strip.home-section--labeled :deep(> p:last-child:has(> a:only-child)) {
    grid-row: auto;
  }

  .home-section :deep(> p:last-child:has(> a:only-child)) {
    margin-top: 16px;
  }

  /* The "view all" link goes between the description and the content, as on the former site. */
  .home-section:not(.home-section--split) > :deep(*) {
    order: 2;
  }

  .home-section:not(.home-section--split) :deep(> h2),
  .home-section:not(.home-section--split) :deep(> h2 + p) {
    order: 0;
  }

  .home-section:not(.home-section--split) :deep(> p:last-child:has(> a:only-child)) {
    order: 1;
  }

  .home-section--duo {
    row-gap: 40px;
  }

  .home-section--band {
    padding: 56px 0;
  }

  .home-section--strip {
    margin-bottom: -24px;
  }

  .home-section--strip :deep(> p:last-child:has(> a:only-child)) {
    margin-top: 20px;
  }
}
</style>
