<script setup lang="ts">
/**
 * Home page section: the theme banner with a muted background video.
 *
 * ```yaml
 * - type: HomeVideoBanner
 *   banner: /images/poster.jpg   # also the video poster and the fallback image
 *   video: /videos/clip.mp4
 *   bannerMask: { light: 0.4 }
 *   hero: { name, tagline, text, actions }
 * ```
 */
import VPHomeBanner from "@theme/Home/VPHomeBanner.vue";
import { onBeforeUnmount, onMounted, ref, shallowRef, watch } from "vue";
import { withBase } from "vuepress/client";
import { attachBackgroundVideo } from "../utils/background-video";

const props = defineProps<{
  banner?: string;
  bannerMask?: number | { light?: number; dark?: number };
  hero?: Record<string, unknown>;
  video?: string;
}>();

const bannerRef = ref<{ $el: HTMLElement } | null>(null);
const target = shallowRef<HTMLElement | null>(null);
const video = ref<HTMLVideoElement | null>(null);
const failed = ref(false);
let detach: (() => void) | undefined;

// The video is client only: the banner background image shows during SSR and as a fallback.
onMounted(() => {
  target.value = bannerRef.value?.$el ?? null;
});
watch(video, (element) => {
  detach?.();
  detach = element ? attachBackgroundVideo(element) : undefined;
});
onBeforeUnmount(() => detach?.());
</script>

<template>
  <div class="home-video-banner">
    <VPHomeBanner ref="bannerRef" :banner="banner" :banner-mask="bannerMask" :hero="hero" />
    <Teleport v-if="target && props.video && !failed" :to="target">
      <video
        ref="video"
        class="home-video-banner__video"
        muted
        loop
        playsinline
        preload="metadata"
        :poster="banner ? withBase(banner) : undefined"
        aria-hidden="true"
        @error="failed = true"
      >
        <source :src="withBase(props.video)" type="video/mp4" @error="failed = true" />
      </video>
    </Teleport>
  </div>
</template>

<style scoped>
.home-video-banner :deep(.vp-home-banner) {
  overflow: hidden;
}

/* Stack: banner background < video < mask < content (the theme gives the content z-index 1). */
.home-video-banner :deep(.banner-mask) {
  z-index: 1;
}

.home-video-banner :deep(.vp-home-banner .container) {
  z-index: 2;
}

.home-video-banner__video {
  position: absolute;
  inset: 0;
  z-index: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}
</style>
