<script setup lang="ts">
/**
 * Page heading band for pages that use the home layout: breadcrumb, small label, title and
 * description on a soft full width background. Use it as the first home section:
 *
 * ```yaml
 * pageLayout: home
 * config:
 *   - type: PageIntro
 *     label: 学联
 *     title: 关于学联
 *     description: 认识哥本哈根学联的团队与部门。
 *   - type: custom
 * ```
 *
 * `title` and `description` default to the page frontmatter.
 */
import { computed } from "vue";
import { RouteLink, usePageFrontmatter } from "vuepress/client";
import { VPIcon } from "vuepress-theme-plume/client";
import { localePath } from "../data/locales";
import { useCssa } from "../composables/useCssa";

const props = defineProps<{ label?: string; title?: string; description?: string }>();
const frontmatter = usePageFrontmatter<{ title?: string; description?: string }>();
const { t, locale } = useCssa();
const title = computed(() => props.title ?? frontmatter.value.title);
const description = computed(() => props.description ?? frontmatter.value.description);
</script>

<template>
  <section class="page-intro">
    <div class="page-intro__inner">
      <nav class="page-intro__breadcrumbs" :aria-label="t.a11y.breadcrumbs">
        <RouteLink :to="localePath(locale)">{{ t.nav.home }}</RouteLink>
        <VPIcon name="lucide:chevron-right" />
        <span aria-current="page">{{ title }}</span>
      </nav>
      <p v-if="label" class="page-intro__label">{{ label }}</p>
      <h1>{{ title }}</h1>
      <p v-if="description" class="page-intro__description">{{ description }}</p>
    </div>
  </section>
</template>

<style scoped>
.page-intro {
  border-bottom: 1px solid var(--vp-c-divider);
  background-color: var(--vp-c-bg-soft);
}

/* Same width and side spacing as the home sections (`.vp-home-box`). */
.page-intro__inner {
  max-width: 1152px;
  margin: 0 auto;
  padding: 28px 0 56px;
}

.page-intro__breadcrumbs {
  display: flex;
  gap: 6px;
  align-items: center;
  margin-bottom: 40px;
  color: var(--vp-c-text-3);
  font-size: 0.75rem;
}

.page-intro__breadcrumbs a {
  color: inherit;
  text-decoration: none;
  transition: color var(--vp-t-color);
}

.page-intro__breadcrumbs a:hover {
  color: var(--vp-c-brand-1);
}

.page-intro__label {
  display: flex;
  gap: 10px;
  align-items: center;
  margin: 0 0 16px;
  color: var(--vp-c-brand-1);
  font-size: 0.75rem;
  font-weight: 600;
}

.page-intro__label::before {
  content: "";
  width: 20px;
  height: 1px;
  background-color: currentcolor;
}

.page-intro h1 {
  margin: 0;
  font-size: clamp(2rem, 4vw, 3rem);
  font-weight: 700;
  line-height: 1.3;
}

.page-intro__description {
  margin: 12px 0 0;
  color: var(--vp-c-text-2);
}

@media (max-width: 1247px) {
  .page-intro__inner {
    margin: 0 48px;
  }
}

@media (max-width: 639px) {
  .page-intro__inner {
    margin: 0 24px;
    padding: 20px 0 40px;
  }

  .page-intro__breadcrumbs {
    margin-bottom: 28px;
  }
}
</style>
