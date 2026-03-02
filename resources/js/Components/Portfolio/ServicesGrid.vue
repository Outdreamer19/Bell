<script setup>
const props = defineProps({
  services: {
    type: Array,
    required: true
  },
  title: {
    type: String,
    default: 'My Services & Expertise'
  },
  intro: {
    type: String,
    default: 'From Invoicefeed to e-commerce platforms, I deliver comprehensive digital solutions that drive business growth'
  },
  landingZoneRef: {
    type: Object,
    default: null
  }
});
</script>

<template>
  <div class="max-w-6xl mx-auto px-6">
    <!-- Two columns: content left, card landing zone right -->
    <div class="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_360px] lg:gap-x-8 lg:items-start">
      <!-- Left column: title, intro, list -->
      <div>
        <h2 class="text-5xl font-bold uppercase tracking-tight text-slate-900 mb-4 md:text-6xl">
          {{ title }}
        </h2>
        <p class="text-lg text-slate-600 leading-relaxed mb-8">
          {{ intro }}
        </p>
        <!-- Service list with chevrons -->
        <div class="space-y-0 border-t border-slate-200 pt-2">
          <div
            v-for="(service, index) in services"
            :key="index"
            class="group flex items-center justify-between py-4 border-b border-slate-100 hover:border-slate-200 transition-colors cursor-default"
          >
            <span class="text-[1.75rem] font-medium uppercase tracking-wide text-slate-800 group-hover:text-slate-900">
              {{ index + 1 }}. {{ service.title }}
            </span>
            <svg class="w-4 h-4 text-slate-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 15l7-7 7 7"></path>
            </svg>
          </div>
        </div>
      </div>

      <!-- Right column: card landing zone only (same card moves here from hero, then on to About Me) -->
      <div class="flex justify-end">
        <div
          :ref="landingZoneRef"
          data-testid="card-landing-zone"
          class="relative w-[320px] min-h-[380px] shrink-0 rounded-2xl md:w-[360px] md:min-h-[420px]"
          aria-hidden="true"
        />
      </div>
    </div>

    <!-- Services Grid (full width below two-column block) -->
    
  </div>
</template>
