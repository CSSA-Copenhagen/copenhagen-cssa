<script lang="ts" setup>
// Overrides the theme's language menu (wide screens) so the languages keep the order of
// `locales` instead of moving the current language to the top. Registered in `config.ts`.
import VPFlyout from "@theme/VPFlyout.vue";
import VPMenuLink from "@theme/VPMenuLink.vue";
import { useData, useLangs } from "vuepress-theme-plume/client";

const { theme } = useData();
const { currentLang, localeLinks } = useLangs({ removeCurrent: false });
</script>

<template>
  <VPFlyout
    v-if="localeLinks.length > 1 && currentLang.text"
    class="vp-navbar-translations"
    icon="vpi-languages"
    :label="theme.selectLanguageText || 'Change Language'"
  >
    <div class="items">
      <template v-for="locale in localeLinks" :key="locale.link">
        <p v-if="locale.text === currentLang.text" class="title">{{ locale.text }}</p>
        <VPMenuLink v-else :item="locale" />
      </template>
    </div>
  </VPFlyout>
</template>

<style scoped>
.vp-navbar-translations {
  display: none;
}

@media (min-width: 1280px) {
  .vp-navbar-translations {
    display: flex;
    align-items: center;
  }
}

.title {
  padding: 0 24px 0 12px;
  font-size: 14px;
  font-weight: 700;
  line-height: 32px;
  color: var(--vp-c-text-1);
  transition: color var(--vp-t-color);
}
</style>
