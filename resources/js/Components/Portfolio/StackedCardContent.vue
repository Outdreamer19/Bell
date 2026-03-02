<script setup>
import { computed } from 'vue';

/**
 * Reusable stacked card content.
 * layout="stack" → image on top, then title + description (for sticky card stack).
 * layout="bento" (default) → image left, content right.
 */
const props = defineProps({
  title: { type: String, required: true },
  description: { type: String, default: '' },
  category: { type: String, default: '' },
  color: { type: String, default: '' },
  image: { type: String, default: '' },
  coverImage: { type: String, default: '' },
  features: { type: Array, default: () => [] },
  icon: { type: String, default: '' },
  layout: { type: String, default: 'bento' } // 'stack' | 'bento'
});

const imageSrc = computed(() => props.coverImage || props.image || '');
const hasImage = computed(() => !!imageSrc.value);
const accentColor = computed(() => props.color || '#512FEB');
const isStackLayout = computed(() => props.layout === 'stack');
</script>

<template>
  <!-- Stack layout: full-bleed background image, gradient overlay, text in foreground -->
  <div
    v-if="isStackLayout"
    class="relative flex h-full min-h-0 w-full flex-col overflow-hidden rounded-2xl lg:rounded-3xl"
  >
    <!-- Background image (full-bleed) -->
    <div class="absolute inset-0">
      <img
        v-if="hasImage"
        :src="imageSrc"
        :alt="title"
        class="h-full w-full object-cover"
      />
      <div
        v-else
        class="flex h-full w-full items-center justify-center bg-slate-800"
        :style="props.color ? { backgroundColor: props.color + 'cc' } : {}"
      >
        <span class="text-6xl font-bold text-white opacity-50 lg:text-7xl">
          {{ icon || title.charAt(0) }}
        </span>
      </div>
    </div>

    <!-- Gradient overlay: transparent at top → dark at bottom so text pops -->
    <div
      class="pointer-events-none absolute inset-0 rounded-2xl lg:rounded-3xl"
      style="background: linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.4) 45%, rgba(0,0,0,0.1) 70%, transparent 100%);"
      aria-hidden="true"
    />

    <!-- Foreground content -->
    <div class="relative z-10 flex min-h-0 flex-1 flex-col items-center justify-center overflow-y-auto p-6 text-center lg:p-8 xl:p-10">
      <span
        v-if="category"
        class="mb-3 inline-block w-fit rounded-full px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-white"
        :style="{ backgroundColor: accentColor }"
      >
        {{ category }}
      </span>
      <h3 class="text-2xl font-bold uppercase tracking-tight text-white drop-shadow-sm lg:text-3xl">
        {{ title }}
      </h3>
      <p
        v-if="description"
        class="mt-3 max-w-2xl text-base leading-relaxed text-white/95 lg:mt-4 lg:text-lg"
      >
        {{ description }}
      </p>
      <ul
        v-if="features && features.length"
        class="mt-4 flex flex-wrap justify-center gap-2 lg:mt-5"
      >
        <li
          v-for="(feature, fi) in features"
          :key="fi"
          class="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/15 px-3 py-1.5 text-sm font-medium text-white backdrop-blur-sm"
        >
          <span
            class="flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-white"
            :style="{ backgroundColor: accentColor }"
            aria-hidden="true"
          >
            <svg class="h-2.5 w-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7" />
            </svg>
          </span>
          {{ typeof feature === 'string' ? feature : feature.label }}
        </li>
      </ul>
    </div>
  </div>

  <!-- Bento layout: image left, content right -->
  <div
    v-else
    class="grid min-h-0 h-full w-full grid-cols-1 lg:grid-cols-[0.95fr_1fr]"
  >
    <div
      class="relative flex shrink-0 items-center justify-center overflow-hidden rounded-t-2xl bg-slate-100 lg:min-h-[280px] lg:rounded-l-2xl lg:rounded-tr-none"
      :style="props.color ? { backgroundColor: props.color + '18' } : {}"
    >
      <img
        v-if="hasImage"
        :src="imageSrc"
        :alt="title"
        class="h-full w-full object-cover"
      />
      <span
        v-else
        class="text-6xl opacity-50 lg:text-7xl"
      >
        {{ icon || title.charAt(0) }}
      </span>
    </div>
    <div class="flex flex-col justify-center p-6 lg:p-8 xl:p-10">
      <span
        v-if="category"
        class="mb-2 inline-block w-fit rounded-full bg-slate-100 px-3 py-1 text-xs font-medium uppercase tracking-wider text-slate-500"
      >
        {{ category }}
      </span>
      <h3 class="text-xl font-bold tracking-tight text-slate-900 lg:text-2xl">
        {{ title }}
      </h3>
      <p
        v-if="description"
        class="mt-2 text-sm leading-relaxed text-slate-600 lg:mt-3 lg:text-base"
      >
        {{ description }}
      </p>
      <ul
        v-if="features && features.length"
        class="mt-4 flex flex-wrap gap-2 lg:mt-6"
      >
        <li
          v-for="(feature, fi) in features"
          :key="fi"
          class="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-sm font-medium text-slate-700 shadow-sm"
        >
          <span
            class="flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-white"
            :style="{ backgroundColor: accentColor }"
            aria-hidden="true"
          >
            <svg class="h-2.5 w-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7" />
            </svg>
          </span>
          {{ typeof feature === 'string' ? feature : feature.label }}
        </li>
      </ul>
    </div>
  </div>
</template>
