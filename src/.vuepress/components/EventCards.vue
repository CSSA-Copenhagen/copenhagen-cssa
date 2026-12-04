<script setup lang="ts">
/** Event cards with an all / upcoming / past filter: `<EventCards />`, or `<EventCards :limit="3" />`. */
import { computed, ref } from "vue";
import { RouteLink, withBase } from "vuepress/client";
import { formatPublicationDate, type EventStatus } from "../data/events";
import { useCssa, useEvents } from "../composables/useCssa";

const props = defineProps<{ limit?: number }>();
const { t, locale } = useCssa();
const events = useEvents();
const filter = ref<EventStatus | "all">("all");

const tabs = computed(() =>
  (["all", "upcoming", "past"] as const).map((value) => ({
    value,
    label: t.value.events[value],
    count:
      value === "all" ? events.value.length : events.value.filter((e) => e.status === value).length,
  })),
);
const filtered = computed(() => {
  const list = events.value.filter((e) => filter.value === "all" || e.status === filter.value);
  return props.limit ? list.slice(0, props.limit) : list;
});
</script>

<template>
  <div class="event-cards">
    <div class="event-cards__tabs" role="group" :aria-label="t.events.filter">
      <button
        v-for="tab in tabs"
        :key="tab.value"
        type="button"
        :aria-pressed="filter === tab.value"
        :class="{ active: filter === tab.value }"
        @click="filter = tab.value"
      >
        {{ tab.label }}
        <span>{{ tab.count }}</span>
      </button>
    </div>
    <div class="event-cards__grid" aria-live="polite">
      <article v-for="event in filtered" :key="event.path" class="event-card">
        <RouteLink :to="event.path" class="event-card__cover" :aria-label="event.title">
          <img v-if="event.cover" :src="withBase(event.cover)" :alt="event.title" loading="lazy" />
          <span class="event-card__status">
            {{ event.status === "upcoming" ? t.events.upcoming : t.events.past }}
          </span>
        </RouteLink>
        <div class="event-card__body">
          <p v-if="event.category" class="event-card__category">{{ event.category }}</p>
          <RouteLink :to="event.path" class="event-card__title">{{ event.title }}</RouteLink>
          <p class="event-card__summary">{{ event.summary }}</p>
          <p class="event-card__meta">
            <span v-if="event.date">{{ event.date }}</span>
            <span v-if="event.location">{{ event.location }}</span>
            <span v-if="event.publishedAt">
              {{ t.events.published }} {{ formatPublicationDate(event.publishedAt, locale) }}
            </span>
          </p>
        </div>
      </article>
      <p v-if="filtered.length === 0" class="event-cards__empty">{{ t.events.empty }}</p>
    </div>
  </div>
</template>

<style scoped>
.event-cards {
  margin: 24px 0;
}

.event-cards__tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 20px;
}

.event-cards__tabs button {
  padding: 4px 14px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 999px;
  color: var(--vp-c-text-2);
  font-size: 0.875rem;
  transition:
    border-color var(--vp-t-color),
    color var(--vp-t-color);
}

.event-cards__tabs button span {
  margin-left: 6px;
  color: var(--vp-c-text-3);
}

.event-cards__tabs button.active,
.event-cards__tabs button:hover {
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
}

.event-cards__grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(260px, 1fr));
  gap: 20px;
}

.event-card {
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  background-color: var(--vp-c-bg-soft);
}

.event-card__cover {
  position: relative;
  display: block;
  aspect-ratio: 4 / 3;
  background-color: var(--vp-c-brand-soft);
}

.event-card__cover img {
  width: 100%;
  height: 100%;
  margin: 0;
  object-fit: cover;
}

.event-card__status {
  position: absolute;
  top: 12px;
  left: 12px;
  padding: 2px 10px;
  border-radius: 4px;
  background-color: var(--vp-c-brand-1);
  color: var(--vp-c-white);
  font-size: 0.75rem;
}

.event-card__body {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 8px;
  padding: 16px 18px 18px;
}

.event-card__body p {
  margin: 0;
}

.event-card__category {
  color: var(--vp-c-brand-1);
  font-size: 0.8125rem;
}

.event-card__title {
  color: var(--vp-c-text-1);
  font-size: 1.0625rem;
  font-weight: 600;
  line-height: 1.5;
  text-decoration: none;
}

.event-card__title:hover {
  color: var(--vp-c-brand-1);
}

.event-card__summary {
  flex: 1;
  color: var(--vp-c-text-2);
  font-size: 0.875rem;
  line-height: 1.7;
}

.event-card__meta {
  display: flex;
  flex-direction: column;
  color: var(--vp-c-text-3);
  font-size: 0.8125rem;
  line-height: 1.6;
}

.event-cards__empty {
  grid-column: 1 / -1;
  color: var(--vp-c-text-2);
}
</style>
