<script setup lang="ts">
/** Event facts above the article body, from the `event:` frontmatter. Placed via a layout slot. */
import { usePageFrontmatter } from "vuepress/client";
import type { EventFrontmatter } from "../data/events";
import { useCssa } from "../composables/useCssa";

const frontmatter = usePageFrontmatter<{ event?: EventFrontmatter }>();
const { t } = useCssa();
</script>

<template>
  <div v-if="frontmatter.event" class="hint-container info event-info">
    <p class="hint-container-title">{{ t.events.information }}</p>
    <ul>
      <li v-if="frontmatter.event.date">{{ frontmatter.event.date }}</li>
      <li v-if="frontmatter.event.location">{{ frontmatter.event.location }}</li>
      <li>
        <template v-if="frontmatter.event.status !== 'upcoming'">{{ t.events.ended }}</template>
        <a
          v-else-if="frontmatter.event.registrationUrl"
          :href="frontmatter.event.registrationUrl"
          target="_blank"
          rel="noreferrer"
        >
          {{ t.events.registration }}
        </a>
        <template v-else>{{ t.events.pendingRegistration }}</template>
      </li>
    </ul>
  </div>
</template>
