<script setup lang="ts">
/**
 * Above the body of an event page, from the frontmatter: a link back to the event list, the cover
 * image and the event facts (date, location, registration). Placed via a layout slot.
 */
import { RouteLink, usePageFrontmatter, withBase } from "vuepress/client";
import { VPIcon } from "vuepress-theme-plume/client";
import type { EventFrontmatter } from "../data/events";
import { localePath } from "../data/locales";
import { useCssa } from "../composables/useCssa";

const frontmatter = usePageFrontmatter<{
  title?: string;
  cover?: string;
  event?: EventFrontmatter;
}>();
const { t, locale } = useCssa();
</script>

<template>
  <div v-if="frontmatter.event" class="event-info">
    <RouteLink :to="localePath(locale, '/events')" class="event-info__back">
      <VPIcon name="lucide:arrow-left" />
      {{ t.events.back }}
    </RouteLink>
    <img
      v-if="frontmatter.cover"
      class="event-info__cover"
      :src="withBase(frontmatter.cover)"
      :alt="frontmatter.title"
    />
    <aside class="event-info__facts" :aria-label="t.events.information">
      <p class="event-info__title">{{ t.events.information }}</p>
      <p v-if="frontmatter.event.date">
        <VPIcon name="lucide:calendar-days" />
        <span>{{ frontmatter.event.date }}</span>
      </p>
      <p v-if="frontmatter.event.location">
        <VPIcon name="lucide:map-pin" />
        <span>{{ frontmatter.event.location }}</span>
      </p>
      <p class="event-info__status">
        <template v-if="frontmatter.event.status !== 'upcoming'">{{ t.events.ended }}</template>
        <a
          v-else-if="frontmatter.event.registrationUrl"
          class="event-info__register"
          :href="frontmatter.event.registrationUrl"
          target="_blank"
          rel="noreferrer"
        >
          {{ t.events.registration }}
          <VPIcon name="lucide:arrow-up-right" />
        </a>
        <template v-else>{{ t.events.pendingRegistration }}</template>
      </p>
    </aside>
  </div>
</template>

<style scoped>
.event-info {
  margin-bottom: 32px;
}

.event-info__back {
  display: inline-flex;
  gap: 6px;
  align-items: center;
  margin-bottom: 20px;
  color: var(--vp-c-brand-1);
  font-size: 0.875rem;
  font-weight: 500;
  text-decoration: none;
}

.event-info__back:hover {
  color: var(--vp-c-brand-2);
}

.event-info__cover {
  display: block;
  width: 100%;
  aspect-ratio: 16 / 9;
  margin-bottom: 24px;
  object-fit: contain;
  background-color: var(--cssa-surface-card);
}

.event-info__facts {
  padding: 20px 24px;
  border: 1px solid var(--vp-c-divider);
  background-color: var(--cssa-surface-card);
  font-size: 0.875rem;
}

.event-info__facts p {
  display: flex;
  gap: 10px;
  align-items: flex-start;
  margin: 8px 0;
  color: var(--vp-c-text-2);
  line-height: 1.7;
}

.event-info__facts p :deep(.vp-icon) {
  flex-shrink: 0;
  margin-top: 0.3em;
  color: var(--vp-c-text-3);
}

.event-info__facts .event-info__title {
  margin: 0 0 12px;
  color: var(--vp-c-text-1);
  font-weight: 600;
}

.event-info__facts .event-info__status {
  margin: 14px 0 0;
  padding-top: 14px;
  border-top: 1px solid var(--vp-c-divider);
  color: var(--vp-c-text-3);
}

.event-info__register {
  display: inline-flex;
  gap: 6px;
  align-items: center;
  padding: 8px 18px;
  border-radius: 20px;
  background-color: var(--cssa-brand-solid);
  color: var(--vp-c-white);
  font-weight: 500;
  text-decoration: none;
}

.event-info__register:hover {
  background-color: var(--cssa-brand-solid-hover);
}
</style>
