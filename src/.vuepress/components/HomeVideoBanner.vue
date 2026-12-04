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
  display: flex;
  overflow: hidden;
  min-height: 560px;
  height: min(670px, calc(100svh - var(--vp-nav-height)));
}

/* Layout of the former cssa.dk hero: small tagline above a two line title, aligned with the sections. */
.home-video-banner :deep(.vp-home-banner .container) {
  max-width: calc(1152px + 96px);
  padding: 0 0 18px;
}

.home-video-banner :deep(.vp-home-banner .content) {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  padding: 0 48px;
}

.home-video-banner :deep(.vp-home-banner .content .hero-tagline) {
  order: -1;
  margin: 0 0 28px;
  color: var(--vp-c-text-hero-text);
  font-size: 12px;
  font-weight: 400;
  letter-spacing: 0.04em;
}

.home-video-banner :deep(.vp-home-banner .content .hero-tagline .line) {
  width: 30px;
}

/*
 * A line break in `hero.name` starts the second line. `keep-all` keeps each Chinese line in one
 * piece; Latin text can still wrap at spaces in very narrow windows.
 */
.home-video-banner :deep(.vp-home-banner .content .hero-name) {
  font-size: clamp(3.2rem, 5.8vw, 5rem);
  font-weight: 650;
  line-height: 1.17;
  letter-spacing: -0.025em;
  white-space: pre-line;
  word-break: keep-all;
}

@media (max-width: 760px) {
  .home-video-banner :deep(.vp-home-banner .content .hero-name) {
    font-size: clamp(2.8rem, 7vw, 4rem);
  }
}

.home-video-banner :deep(.vp-home-banner .content .hero-text) {
  max-width: 530px;
  margin: 26px 0 30px;
}

.home-video-banner :deep(.vp-home-banner .actions) {
  padding-top: 0;
}

@media (max-width: 639px) {
  .home-video-banner :deep(.vp-home-banner) {
    min-height: 520px;
    height: 600px;
  }

  .home-video-banner :deep(.vp-home-banner .content) {
    padding: 0 20px;
  }

  .home-video-banner :deep(.vp-home-banner .content .hero-name) {
    font-size: clamp(2.35rem, 9vw, 3.4rem);
  }

  .home-video-banner :deep(.vp-home-banner .content .hero-tagline) {
    margin-bottom: 24px;
    font-size: 10px;
  }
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
