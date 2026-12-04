<script lang="ts" setup>
// Overrides the theme's navbar title: logo, the short name and, on a second smaller line, the full
// name of the association, as on the former site. Registered in `config.ts`.
import VPImage from "@theme/VPImage.vue";
import VPLink from "@theme/VPLink.vue";
import { useRouteLocale } from "vuepress/client";
import { useData, useLayout, useSidebarControl } from "vuepress-theme-plume/client";
import { useCssa } from "../composables/useCssa";

const { theme, site } = useData();
const { hasSidebar } = useLayout();
const routeLocale = useRouteLocale();
const { isSidebarCollapsed } = useSidebarControl();
const { t } = useCssa();
</script>

<template>
  <div class="vp-navbar-title" :class="{ 'has-sidebar': hasSidebar && !isSidebarCollapsed }">
    <VPLink class="title" :href="theme.home ?? routeLocale" no-icon>
      <slot name="nav-bar-title-before" />

      <VPImage
        v-if="theme.logo"
        class="logo"
        :image="{ light: theme.logo, dark: theme.logoDark || theme.logo }"
      />
      <span class="name">
        <span class="short-name">{{ site.title }}</span>
        <span class="full-name">{{ t.site.fullName }}</span>
      </span>

      <slot name="nav-bar-title-after" />
    </VPLink>
  </div>
</template>

<style scoped>
.title {
  display: flex;
  align-items: center;
  width: 100%;
  height: var(--vp-nav-height);
  color: var(--vp-c-text-1);
  border-bottom: 1px solid transparent;
  transition:
    opacity var(--vp-t-color),
    color var(--vp-t-color),
    border-bottom var(--vp-t-color);
}

@media (min-width: 960px) {
  .title {
    flex-shrink: 0;
  }

  .vp-navbar-title.has-sidebar .title {
    border-bottom-color: var(--vp-c-divider);
  }
}

:deep(.logo) {
  flex-shrink: 0;
  height: 40px;
  margin-right: 10px;
  border-radius: 50%;
}

.name {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.short-name {
  font-size: 16px;
  font-weight: 650;
  line-height: 1.3;
}

/* Long full names (English, Danish) wrap within this width instead of pushing the menu. */
.full-name {
  max-width: 230px;
  margin-top: 2px;
  color: var(--vp-c-text-2);
  font-size: 10.5px;
  font-weight: 500;
  line-height: 1.35;
  white-space: normal;
}
</style>
