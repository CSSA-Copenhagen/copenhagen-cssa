<script setup lang="ts">
/**
 * Chapter overview: a sticky list of the `##` headings on the left, the chapters on the right with
 * a number (01, 02, …) above each heading. Keep blank lines around the content:
 *
 * ```md
 * <GuideChapters label="章节导览" note="以下为章节导览，完整内容请阅读原文。">
 *
 * ## 行前准备 {#before-arrival}
 *
 * 一句说明。
 *
 * ::: collapse
 * …
 * :::
 *
 * </GuideChapters>
 * ```
 */
import { computed, Static, useSlots, type VNode } from "vue";

defineProps<{ label?: string; note?: string }>();
const slots = useSlots();

function text(node: VNode | string | unknown): string {
  if (typeof node === "string") return node;
  if (Array.isArray(node)) return node.map(text).join("");
  const children = (node as VNode)?.children;
  return typeof children === "string" || Array.isArray(children) ? text(children) : "";
}

const STATIC_HEADING = /<h2[^>]*\sid="([^"]+)"[^>]*>([\s\S]*?)<\/h2>/g;

/** The `##` headings in the slot, read from the vnodes so the list is also rendered on the server. */
const chapters = computed(() =>
  (slots.default?.() ?? []).flatMap((node) => {
    if (node.type === "h2" && node.props?.id)
      return [{ id: String(node.props.id), title: text(node.children).trim() }];
    // The Vue compiler may merge long static Markdown into one vnode that holds the HTML string.
    if (node.type === Static && typeof node.children === "string")
      return [...node.children.matchAll(STATIC_HEADING)].map(([, id, html]) => ({
        id,
        title: html.replace(/<[^>]+>/g, "").trim(),
      }));
    return [];
  }),
);
const number = (index: number) => String(index + 1).padStart(2, "0");
</script>

<template>
  <div class="guide-chapters">
    <aside class="guide-chapters__nav">
      <p v-if="label" class="guide-chapters__label">{{ label }}</p>
      <a v-for="(chapter, index) in chapters" :key="chapter.id" :href="`#${chapter.id}`">
        <span>{{ number(index) }}</span>
        {{ chapter.title }}
      </a>
      <p v-if="note" class="guide-chapters__note">{{ note }}</p>
    </aside>
    <div class="guide-chapters__content">
      <slot />
    </div>
  </div>
</template>

<style scoped>
.guide-chapters {
  display: grid;
  grid-template-columns: 220px minmax(0, 1fr);
  gap: 72px;
  margin: 64px 0;
}

.guide-chapters__nav {
  position: sticky;
  top: calc(var(--vp-nav-height) + 32px);
  align-self: start;
}

.guide-chapters__label {
  margin: 0 0 16px;
  color: var(--vp-c-brand-1);
  font-size: 0.75rem;
  font-weight: 600;
}

.guide-chapters__nav a {
  display: flex;
  gap: 14px;
  padding: 12px 0;
  border-bottom: 1px solid var(--vp-c-divider);
  color: var(--vp-c-text-1);
  font-size: 0.875rem;
  text-decoration: none;
  transition: color var(--vp-t-color);
}

.guide-chapters__nav a:hover {
  color: var(--vp-c-brand-1);
}

.guide-chapters__nav a span {
  color: var(--vp-c-text-3);
  font-size: 0.75rem;
  font-variant-numeric: tabular-nums;
  line-height: 1.75rem;
}

.guide-chapters__note {
  margin: 20px 0 0;
  color: var(--vp-c-text-3);
  font-size: 0.75rem;
  line-height: 1.8;
}

.guide-chapters__content {
  counter-reset: chapter;
}

.guide-chapters__content :deep(> h2) {
  margin: 56px 0 0;
  padding-top: 48px;
  font-size: 1.75rem;
  counter-increment: chapter;
}

.guide-chapters__content :deep(> h2:first-child) {
  margin-top: 0;
  padding-top: 0;
  border-top: 0;
}

/* Chapter number above the heading. */
.guide-chapters__content :deep(> h2)::before {
  content: counter(chapter, decimal-leading-zero);
  display: block;
  margin-bottom: 8px;
  color: var(--vp-c-brand-1);
  font-size: 0.75rem;
  font-weight: 600;
  line-height: 1.6;
}

.guide-chapters__content :deep(> h2 + p) {
  margin: 8px 0 24px;
  color: var(--vp-c-text-2);
  font-size: 0.875rem;
}

@media (max-width: 959px) {
  .guide-chapters {
    grid-template-columns: minmax(0, 1fr);
    gap: 40px;
    margin: 48px 0;
  }

  .guide-chapters__nav {
    position: static;
  }
}
</style>
