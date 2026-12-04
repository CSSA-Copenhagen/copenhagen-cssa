<script setup lang="ts">
/**
 * Brand colored banner that leads to the student guide. The Markdown content (heading, text, link)
 * goes on the left, the chapter lines on the right. Keep blank lines around the content:
 *
 * ```md
 * <HomeGuideBanner label="NEW TO COPENHAGEN?" :chapter="['YOUR NEXT', 'CHAPTER.']" caption="…">
 *
 * ## 初来乍到？<br>从这里，开始你的新生活。
 *
 * 说明文字。
 *
 * [查看新生指南](/zh/guide/)
 *
 * </HomeGuideBanner>
 * ```
 */
defineProps<{
  label?: string;
  chapter?: string[];
  caption?: string;
}>();
</script>

<template>
  <section class="home-guide-banner">
    <div class="home-guide-banner__main">
      <p v-if="label" class="home-guide-banner__label">{{ label }}</p>
      <slot />
    </div>
    <div v-if="chapter?.length" class="home-guide-banner__chapter">
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          d="M12 7v14M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"
          fill="none"
          stroke="currentColor"
          stroke-width="0.9"
          stroke-linejoin="round"
        />
      </svg>
      <strong>
        <span v-for="line in chapter" :key="line">{{ line }}</span>
      </strong>
      <p v-if="caption">{{ caption }}</p>
    </div>
  </section>
</template>

<style scoped>
.home-guide-banner {
  --home-guide-text: var(--vp-c-white);
  --home-guide-muted: var(--cssa-on-brand-muted);
  --home-guide-line: var(--cssa-on-brand-line);
  display: grid;
  grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr);
  gap: 48px;
  align-items: center;
  margin: 88px 0;
  padding: 52px 60px;
  background-color: var(--cssa-brand-solid);
  color: var(--home-guide-text);
}

.home-guide-banner__label {
  margin: 0 0 20px;
  color: var(--home-guide-muted);
  font-size: 0.6875rem;
  font-weight: 600;
  letter-spacing: 0.12em;
}

.home-guide-banner__main :deep(h2) {
  margin: 0;
  padding: 0;
  border-top: 0;
  color: var(--home-guide-text);
  font-size: clamp(1.6rem, 2.6vw, 2.35rem);
  line-height: 1.5;
}

.home-guide-banner__main :deep(h2 .header-anchor) {
  color: inherit;
  text-decoration: none;
}

.home-guide-banner__main :deep(p) {
  margin: 20px 0 0;
  color: var(--home-guide-muted);
  font-size: 0.875rem;
  line-height: 1.9;
}

.home-guide-banner__main :deep(p:last-child:has(> a:only-child)) {
  margin-top: 28px;
}

.home-guide-banner__main :deep(p:last-child > a:only-child) {
  display: inline-block;
  padding: 12px 24px;
  border-radius: 4px;
  background-color: var(--vp-c-white);
  color: var(--cssa-brand-on-light);
  font-weight: 500;
  text-decoration: none;
  transition: opacity var(--vp-t-color);
}

.home-guide-banner__main :deep(p:last-child > a:only-child)::after {
  content: " ↗";
}

.home-guide-banner__main :deep(p:last-child > a:only-child:hover) {
  opacity: 0.88;
}

.home-guide-banner__chapter {
  display: flex;
  flex-direction: column;
  align-items: center;
  align-self: stretch;
  justify-content: center;
  padding-left: 48px;
  border-left: 1px solid var(--home-guide-line);
  color: var(--home-guide-muted);
  text-align: center;
}

.home-guide-banner__chapter svg {
  width: 102px;
  height: 102px;
  margin-bottom: 26px;
}

.home-guide-banner__chapter strong {
  font-size: clamp(1.6rem, 2.7vw, 2.5rem);
  font-weight: 600;
  line-height: 1.2;
  letter-spacing: -0.025em;
}

.home-guide-banner__chapter strong span {
  display: block;
}

.home-guide-banner__chapter p {
  margin: 22px 0 0;
  color: inherit;
  font-size: 0.6875rem;
  letter-spacing: 0.12em;
}

@media (max-width: 1000px) {
  .home-guide-banner {
    gap: 32px;
    padding: 42px;
  }

  .home-guide-banner__chapter {
    padding-left: 32px;
  }
}

@media (max-width: 760px) {
  .home-guide-banner {
    grid-template-columns: minmax(0, 1fr);
    gap: 30px;
    margin: 56px 0;
    padding: 32px;
  }

  .home-guide-banner__main :deep(h2) {
    font-size: 1.65rem;
  }

  .home-guide-banner__chapter {
    flex-flow: row wrap;
    gap: 20px;
    justify-content: flex-start;
    padding: 28px 0 0;
    border-top: 1px solid var(--home-guide-line);
    border-left: 0;
    text-align: left;
  }

  .home-guide-banner__chapter svg {
    width: 58px;
    height: 58px;
    margin: 0;
  }

  .home-guide-banner__chapter strong {
    font-size: 1.6rem;
  }

  .home-guide-banner__chapter p {
    width: 100%;
    margin: 0;
  }
}

@media (max-width: 360px) {
  .home-guide-banner {
    padding: 25px;
  }
}
</style>
