<script setup lang="ts">
/**
 * Home page section: a strip of links right below the banner.
 *
 * ```yaml
 * - type: HomeQuickLinks
 *   features:
 *     - { title: 关于学联, details: 组织与部门, link: /zh/about/, icon: lucide:users-round }
 * ```
 *
 * `icon` is an Iconify name shown on the left; add new icons to `markdown.icon.preload` in
 * `config.ts`, since the theme does not find icons in this section by itself.
 */
import { RouteLink } from "vuepress/client";
import { VPIcon } from "vuepress-theme-plume/client";

defineProps<{
  features?: { title: string; details?: string; link: string; icon?: string }[];
}>();
</script>

<template>
  <nav v-if="features?.length" class="home-quick-links">
    <div class="home-quick-links__inner">
      <RouteLink v-for="item in features" :key="item.link" :to="item.link">
        <span v-if="item.icon" class="home-quick-links__icon"><VPIcon :name="item.icon" /></span>
        <span class="home-quick-links__text">
          <strong>{{ item.title }}</strong>
          <span v-if="item.details">{{ item.details }}</span>
        </span>
        <svg
          class="home-quick-links__arrow"
          viewBox="0 0 24 24"
          width="18"
          height="18"
          aria-hidden="true"
        >
          <path d="M7 17 17 7M7 7h10v10" fill="none" stroke="currentColor" stroke-width="1.5" />
        </svg>
      </RouteLink>
    </div>
  </nav>
</template>

<style scoped>
.home-quick-links {
  border-bottom: 1px solid var(--vp-c-divider);
  background-color: var(--vp-c-bg-soft);
}

.home-quick-links__inner {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  max-width: 1152px;
  margin: 0 auto;
}

.home-quick-links a {
  display: flex;
  gap: 16px;
  align-items: center;
  padding: 26px 32px;
  border-right: 1px solid var(--vp-c-divider);
  color: var(--vp-c-text-1);
  text-decoration: none;
}

.home-quick-links a:first-child {
  padding-left: 0;
}

.home-quick-links a:last-child {
  padding-right: 0;
  border-right: 0;
}

.home-quick-links__icon {
  display: inline-flex;
  flex-shrink: 0;
  margin-right: 8px;
  color: var(--vp-c-brand-1);
  font-size: 26px;
}

.home-quick-links__icon :deep(.vp-icon) {
  width: 1em;
  height: 1em;
  margin: 0;
}

.home-quick-links__text {
  display: flex;
  flex: 1;
  flex-direction: column;
  min-width: 0;
}

.home-quick-links strong {
  font-weight: 500;
  transition: color var(--vp-t-color);
}

.home-quick-links__text span {
  color: var(--vp-c-text-2);
  font-size: 0.75rem;
}

.home-quick-links__arrow {
  flex-shrink: 0;
  color: var(--vp-c-text-3);
  transition:
    color var(--vp-t-color),
    transform 0.15s;
}

.home-quick-links a:hover strong,
.home-quick-links a:hover .home-quick-links__arrow {
  color: var(--vp-c-brand-1);
}

.home-quick-links a:hover .home-quick-links__arrow {
  transform: translate(2px, -2px);
}

/* Same side spacing as the home sections (`.vp-home-box`). */
@media (max-width: 1247px) {
  .home-quick-links__inner {
    margin: 0 48px;
  }
}

@media (max-width: 639px) {
  .home-quick-links__inner {
    margin: 0;
  }

  .home-quick-links a,
  .home-quick-links a:first-child,
  .home-quick-links a:last-child {
    padding: 20px 16px;
  }

  .home-quick-links strong {
    font-size: 0.875rem;
  }

  .home-quick-links__text span,
  .home-quick-links__arrow,
  .home-quick-links__icon {
    display: none;
  }
}
</style>
