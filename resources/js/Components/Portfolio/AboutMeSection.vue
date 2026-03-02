<script setup>
const props = defineProps({
  title: {
    type: String,
    default: 'About Me'
  },
  intro: {
    type: String,
    required: true
  },
  stats: {
    type: Array,
    default: () => [
      { value: '12', label: 'Years of Experience' },
      { value: '270', label: 'Completed Projects' },
      { value: '50+', label: 'Clients on Worldwide' }
    ]
  },
  phone: {
    type: String,
    default: '+1 (555) 123-4567'
  },
  email: {
    type: String,
    default: 'hello@example.com'
  },
  storyButtonLabel: {
    type: String,
    default: 'My Story'
  },
  imageSrc: {
    type: String,
    default: '/img/shane-bell.jpg'
  },
  imageAlt: {
    type: String,
    default: 'Portrait'
  },
  /** Ref for the card landing zone (same card arrives here from Hero → Services) */
  landingZoneRef: {
    type: Object,
    default: null
  },
  /** When false, the fixed card has landed here; show static card so it stays in layout */
  fixedCardVisible: {
    type: Boolean,
    default: true
  }
});

defineEmits(['scroll-to']);
</script>

<template>
  <div class="bg-white py-24" style="min-height: 180vh;">
    <div class="max-w-6xl mx-auto px-6">
      <div class="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_400px] lg:gap-16 lg:items-center">
        <!-- Left column: heading, intro, stats, contact, social, button -->
        <div>
          <div class="flex items-start gap-3 mb-6">
            <div class="w-2 h-2 rounded-full bg-[#512FEB] shrink-0 mt-2.5" aria-hidden="true"></div>
            <div>
              <h2 class="text-3xl md:text-4xl font-bold uppercase tracking-tight text-slate-900">
                {{ title }}
              </h2>
              <p class="mt-4 text-lg text-slate-600 leading-relaxed max-w-xl">
                {{ intro }}
              </p>
            </div>
          </div>

          <!-- Stats -->
          <div class="flex flex-wrap gap-8 md:gap-12 mt-10">
            <div v-for="(stat, i) in stats" :key="i" class="flex flex-col">
              <span class="text-3xl md:text-4xl font-bold text-[#512FEB]">{{ stat.value }}</span>
              <span class="text-sm text-slate-600 mt-1">{{ stat.label }}</span>
            </div>
          </div>

          <!-- Contact -->
          <div class="mt-10 space-y-2 text-slate-700">
            <p><span class="font-semibold text-slate-900">Call Today :</span> {{ phone }}</p>
            <p><span class="font-semibold text-slate-900">Email :</span> {{ email }}</p>
          </div>

          <!-- Social (placeholder icons) -->
          <div class="flex gap-4 mt-8">
            <a href="#" class="text-slate-400 hover:text-[#512FEB] transition-colors" aria-label="Twitter">𝕏</a>
            <a href="#" class="text-slate-400 hover:text-[#512FEB] transition-colors" aria-label="LinkedIn">
              <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
            </a>
            <a href="#" class="text-slate-400 hover:text-[#512FEB] transition-colors" aria-label="GitHub">
              <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
            </a>
          </div>

          <!-- My Story button -->
          <button
            type="button"
            class="mt-10 px-8 py-3 rounded-lg border-2 border-[#512FEB] text-[#512FEB] font-semibold uppercase tracking-wide text-sm hover:bg-[#512FEB] hover:text-white transition-colors"
            @click="$emit('scroll-to', 'projects')"
          >
            {{ storyButtonLabel }}
          </button>
        </div>

        <!-- Right column: landing zone for the same card (Hero → Services → here). Static card when fixed has landed. -->
        <div class="flex justify-center lg:justify-end">
          <div
            :ref="landingZoneRef"
            data-testid="about-me-card-landing-zone"
            class="relative w-[320px] min-h-[380px] md:w-[360px] md:min-h-[420px] rounded-2xl overflow-hidden shrink-0"
          >
            <!-- Static card (portrait, slight rotation) – visible when fixed card has landed and been hidden -->
            <div
              v-show="!fixedCardVisible"
              data-testid="about-me-static-card"
              class="absolute inset-0 rounded-2xl overflow-hidden shadow-xl bg-white"
              style="transform: rotate(-8deg);"
            >
              <img
                :src="imageSrc"
                :alt="imageAlt"
                class="w-full h-full object-cover object-top rounded-2xl"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
