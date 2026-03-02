<script setup>
/**
 * StickyCardStack – Portavia-style stacking scroll effect.
 * Wraps any card content via default slot. Does not change card design.
 * Each card is sticky (top: 10vh); as you scroll, the next card slides up and stacks.
 * Cards underneath scale down (e.g. 0.9) for depth. Scroll progress drives scale.
 */
import { ref, onMounted, onUnmounted, computed } from 'vue';

const props = defineProps({
  items: {
    type: Array,
    required: true
  },
  /** Sticky top offset – same value for all cards so they overlap when stuck (e.g. 100px) */
  stickyTop: {
    type: String,
    default: '100px'
  },
  /** Scale when card is covered by the next one (Card N scales to this when Card N+1 overlaps) */
  coveredScale: {
    type: Number,
    default: 0.95
  },
  /** Disable sticky stack (e.g. mobile or reduced motion) */
  disableStack: {
    type: Boolean,
    default: false
  }
});

const scrollContainerRef = ref(null);
const topIndex = ref(0);

const n = computed(() => props.items.length);
const sectionHeightVh = computed(() => Math.max(n.value * 100, 100));

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

function updateScrollState() {
  if (props.disableStack || !scrollContainerRef.value || props.items.length === 0) return;
  const el = scrollContainerRef.value;
  const rect = el.getBoundingClientRect();
  const vh = window.innerHeight;
  const sectionHeight = el.offsetHeight;
  const scrollRange = sectionHeight - vh;
  if (scrollRange <= 0) {
    topIndex.value = 0;
    return;
  }
  const scrollInto = -rect.top;
  const progress = clamp(scrollInto / scrollRange, 0, 1);
  topIndex.value = Math.min(Math.floor(progress * n.value), n.value - 1);
}

function getWrapperStyle(index) {
  const covered = index < topIndex.value;
  return {
    transform: `scale(${covered ? props.coveredScale : 1})`,
    transition: 'transform 0.3s ease'
  };
}

function onScroll() {
  updateScrollState();
}

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true });
  requestAnimationFrame(updateScrollState);
});

onUnmounted(() => {
  window.removeEventListener('scroll', onScroll);
});
</script>

<template>
  <!-- Sticky stack: each card in a 100vh block; same top + rising z-index so cards overlap. No overflow-hidden on parents. -->
  <div
    v-if="!disableStack && items.length > 0"
    ref="scrollContainerRef"
    class="sticky-card-stack relative w-full overflow-visible"
    :style="{ height: `${sectionHeightVh}vh` }"
  >
    <div class="mx-auto w-full max-w-screen-xl overflow-visible px-6">
      <div
        v-for="(item, index) in items"
        :key="index"
        class="h-[100vh] overflow-visible"
      >
        <!-- position: sticky + same top so each card stacks over the previous; z-index 10, 20, 30 so newer slides over -->
        <div
          class="sticky left-0 right-0 w-full"
          :style="{
            top: stickyTop,
            zIndex: (index + 1) * 10,
            ...getWrapperStyle(index)
          }"
        >
          <slot
            :item="item"
            :index="index"
            :is-covered="index < topIndex"
          />
        </div>
      </div>
    </div>
  </div>

  <!-- Fallback: simple list when stack is disabled -->
  <div
    v-else
    class="grid grid-cols-1 gap-8 lg:grid-cols-3"
  >
    <div
      v-for="(item, index) in items"
      :key="'list-' + index"
    >
      <slot
        :item="item"
        :index="index"
        :is-covered="false"
      />
    </div>
  </div>
</template>
