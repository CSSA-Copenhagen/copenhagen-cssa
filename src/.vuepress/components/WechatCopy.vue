<script setup lang="ts">
/** A WeChat ID (or account name) with a copy button: `<WechatCopy value="id" label="..." />`. */
import { computed, ref } from "vue";
import { useCssa } from "../composables/useCssa";

const props = defineProps<{ value: string; label?: string }>();
const { t } = useCssa();
const status = ref<"idle" | "copied" | "failed">("idle");
const label = computed(() => props.label ?? t.value.common.wechat);

async function copy() {
  try {
    await navigator.clipboard.writeText(props.value);
    status.value = "copied";
  } catch {
    status.value = "failed";
  }
}
</script>

<template>
  <span class="wechat-copy">
    <span class="wechat-copy__label">{{ label }}</span>
    <code class="wechat-copy__value">{{ value }}</code>
    <button
      type="button"
      class="wechat-copy__button"
      :aria-label="`${t.common.copy} ${label} ${value}`"
      @click="copy"
    >
      {{ status === "copied" ? t.common.copied : t.common.copy }}
    </button>
    <span class="wechat-copy__feedback" role="status">
      {{ status === "failed" ? t.common.manualCopy : "" }}
    </span>
  </span>
</template>

<style scoped>
.wechat-copy {
  display: inline-flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}

.wechat-copy__label {
  color: var(--vp-c-text-2);
  font-size: 0.875em;
}

.wechat-copy__value {
  user-select: all;
}

.wechat-copy__button {
  padding: 2px 10px;
  border: 1px solid var(--vp-c-brand-1);
  border-radius: 4px;
  color: var(--vp-c-brand-1);
  font-size: 0.8125rem;
  line-height: 1.6;
  transition:
    background-color var(--vp-t-color),
    color var(--vp-t-color);
}

.wechat-copy__button:hover {
  border-color: var(--cssa-brand-solid);
  background-color: var(--cssa-brand-solid);
  color: var(--vp-c-white);
}

.wechat-copy__feedback:empty {
  display: none;
}

.wechat-copy__feedback {
  width: 100%;
  color: var(--vp-c-text-2);
  font-size: 0.8125rem;
}
</style>
