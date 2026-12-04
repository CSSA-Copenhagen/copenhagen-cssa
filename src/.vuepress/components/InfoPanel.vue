<script setup lang="ts">
/**
 * Highlighted block with an optional Iconify icon and small label; the content is Markdown. Keep
 * blank lines around the content:
 *
 * ```md
 * <InfoPanel icon="lucide:book-open" label="学联留学手册" layout="row">
 *
 * ## 哥本哈根留学生存手册
 *
 * 说明文字。
 *
 * <VPButton text="在线阅读完整手册" href="https://..." suffix-icon="lucide:arrow-up-right" />
 *
 * </InfoPanel>
 * ```
 *
 * - `tone`: `soft` (default) is a light panel, `brand` a wine red panel with white text, `plain`
 *   has no background and only a top divider.
 * - `layout`: by default the icon sits above the content. `side` puts the icon on the left; `row`
 *   also moves a `<VPButton>` at the end of the content to the right.
 * - In the content, a paragraph that starts with bold text (`**报名截止**：…`) is shown as a fact
 *   row between dividers, and plain paragraphs after the links are small notes.
 *   `**2026–2027 学年版**{.version}` is shown as a small version text below the heading.
 */
import { VPIcon } from "vuepress-theme-plume/client";

defineProps<{
  icon?: string;
  label?: string;
  tone?: "soft" | "brand" | "plain";
  layout?: "side" | "row";
}>();
</script>

<template>
  <section
    class="info-panel"
    :class="[`info-panel--${tone ?? 'soft'}`, layout && `info-panel--${layout}`]"
  >
    <span v-if="icon" class="info-panel__icon"><VPIcon :name="icon" /></span>
    <div class="info-panel__body">
      <p v-if="label" class="info-panel__label">{{ label }}</p>
      <slot />
    </div>
  </section>
</template>

<style scoped>
.info-panel {
  --info-panel-text: var(--vp-c-text-1);
  --info-panel-muted: var(--vp-c-text-2);
  --info-panel-accent: var(--vp-c-brand-1);
  --info-panel-line: var(--vp-c-divider);
  display: grid;
  grid-template-columns: minmax(0, 1fr);
  gap: 20px;
  margin: 32px 0;
  padding: 36px 40px;
  border: 1px solid var(--info-panel-line);
  background-color: var(--vp-c-bg-soft);
  color: var(--info-panel-text);
}

.info-panel--brand {
  --info-panel-text: var(--vp-c-white);
  --info-panel-muted: rgb(255 255 255 / 78%);
  --info-panel-accent: var(--vp-c-white);
  --info-panel-line: rgb(255 255 255 / 18%);
  border-color: transparent;
  background-color: var(--vp-c-brand-1);
}

.dark .info-panel--brand {
  background-color: var(--vp-c-brand-3);
}

.info-panel--plain {
  padding: 40px 0 0;
  border-width: 1px 0 0;
  background-color: transparent;
}

.info-panel__icon {
  display: inline-flex;
  color: var(--info-panel-accent);
  font-size: 34px;
}

.info-panel__label {
  margin: 0 0 8px;
  color: var(--info-panel-accent);
  font-size: 0.75rem;
  font-weight: 600;
  line-height: 1.6;
}

.info-panel--brand .info-panel__label {
  color: var(--info-panel-muted);
}

.info-panel__body > :deep(:first-child) {
  margin-top: 0;
}

.info-panel__body > :deep(:last-child) {
  margin-bottom: 0;
}

.info-panel__body :deep(h2),
.info-panel__body :deep(h3) {
  margin: 0 0 12px;
  padding: 0;
  border-top: 0;
  color: var(--info-panel-text);
  line-height: 1.4;
}

.info-panel__body :deep(h2) {
  font-size: clamp(1.5rem, 2.6vw, 1.875rem);
}

.info-panel__body :deep(h3) {
  font-size: 1.5rem;
}

/* A heading after other content starts a new part of the panel, below a divider. */
.info-panel__body :deep(:not(.info-panel__label) + h3) {
  margin-top: 28px;
  padding-top: 24px;
  border-top: 1px solid var(--info-panel-line);
  font-size: 1.0625rem;
}

.info-panel__body :deep(p) {
  margin: 8px 0;
  color: var(--info-panel-muted);
  line-height: 1.9;
}

.info-panel__body :deep(.header-anchor) {
  color: inherit;
  text-decoration: none;
}

.info-panel__body :deep(a:not(.vp-button, .header-anchor)) {
  color: var(--info-panel-accent);
  font-weight: 500;
}

.info-panel--brand .info-panel__body :deep(.header-anchor) {
  color: inherit;
  text-decoration: none;
}

.info-panel__body :deep(a:not(.vp-button, .header-anchor)) {
  text-decoration-color: rgb(255 255 255 / 45%);
}

/* `**报名截止**：日期` as a fact row between dividers. */
.info-panel__body :deep(p:has(> strong:first-child:not(.version))) {
  margin: 24px 0;
  padding: 18px 0;
  border-block: 1px solid var(--info-panel-line);
  color: var(--info-panel-text);
  font-size: 1.0625rem;
  font-weight: 600;
}

.info-panel__body :deep(p > strong:first-child:not(.version)) {
  color: var(--info-panel-muted);
  font-size: 0.875rem;
  font-weight: 500;
}

.info-panel__body :deep(.version) {
  color: var(--info-panel-accent);
  font-size: 0.8125rem;
  font-weight: 500;
}

.info-panel__body :deep(p:has(> .version)) {
  margin-top: -6px;
}

/* Notes after the links, e.g. the publication date. */
.info-panel__body :deep(p:has(> a:only-child) ~ p:not(:has(a, strong))) {
  font-size: 0.75rem;
}

.info-panel__body :deep(.vp-button) {
  margin: 16px 0 8px;
  text-decoration: none;
}

.info-panel--brand .info-panel__body :deep(.vp-button) {
  border-color: var(--vp-c-white);
  background-color: var(--vp-c-white);
  color: var(--vp-c-brand-1);
}

.info-panel--brand .info-panel__body :deep(.vp-button:hover) {
  opacity: 0.88;
}

/* Cards inside the panel, such as the contact channels. */
.info-panel__body :deep(.vp-card-grid) {
  margin-top: 20px;
}

.info-panel__body :deep(.vp-card-wrapper) {
  background-color: var(--vp-c-bg);
}

/* Icon on the left of the content. */
.info-panel--side,
.info-panel--row {
  grid-template-columns: auto minmax(0, 1fr);
  column-gap: 32px;
  align-items: start;
}

/* Icon, content and button in one row. */
.info-panel--row {
  grid-template-columns: auto minmax(0, 1fr) auto;
  align-items: center;
}

.info-panel--row .info-panel__icon {
  justify-content: center;
  align-items: center;
  width: 76px;
  height: 76px;
  border: 1px solid var(--info-panel-line);
  background-color: var(--vp-c-bg);
}

.info-panel--row .info-panel__body {
  display: contents;
}

.info-panel--row .info-panel__body > :deep(*) {
  grid-column: 2;
}

.info-panel--row .info-panel__icon {
  grid-row: 1 / span 6;
}

.info-panel--row .info-panel__body > :deep(.vp-button),
.info-panel--row .info-panel__body > :deep(p:has(> .vp-button)) {
  grid-row: 1 / span 6;
  grid-column: 3;
  margin: 0;
}

.info-panel--row {
  row-gap: 0;
}

@media (max-width: 767px) {
  .info-panel {
    padding: 28px 24px;
  }

  .info-panel--plain {
    padding: 32px 0 0;
  }

  .info-panel--side {
    column-gap: 20px;
  }

  .info-panel--row {
    grid-template-columns: minmax(0, 1fr);
    row-gap: 16px;
  }

  .info-panel--row .info-panel__icon,
  .info-panel--row .info-panel__body > :deep(*),
  .info-panel--row .info-panel__body > :deep(.vp-button),
  .info-panel--row .info-panel__body > :deep(p:has(> .vp-button)) {
    grid-row: auto;
    grid-column: 1;
  }

  .info-panel--row .info-panel__icon {
    width: 60px;
    height: 60px;
    font-size: 28px;
  }
}
</style>
