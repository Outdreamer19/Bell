<script setup>
const props = defineProps({
  benefits: {
    type: Array,
    required: true
  }
});
</script>

<template>
  <div class="max-w-screen-xl mx-auto px-6">
    <!-- Section Header -->
    <div class="text-center mb-16">
      <h2 class="text-4xl font-semibold text-slate-900 mb-4">
        Why Choose Me
      </h2>
      <p class="text-xl text-slate-600 max-w-2xl mx-auto">
        Maximize efficiency and impact with proven development expertise
      </p>
    </div>

    <!-- Benefits Grid -->
    <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
      <div
        v-for="(benefit, index) in benefits"
        :key="index"
        class="flex items-start space-x-4 bg-white border border-slate-200 rounded-xl p-6 shadow-sm hover:shadow-md hover:border-slate-300 transition-all duration-300 group"
      >
        <!-- Icon -->
        <div class="flex-shrink-0 w-12 h-12 bg-[#512FEB]/15 rounded-lg flex items-center justify-center">
          <svg class="w-6 h-6 text-[#512FEB]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
          </svg>
        </div>

        <!-- Content -->
        <div class="flex-1">
          <h3 class="text-lg font-semibold text-slate-900 mb-2">
            {{ benefit.title }}
          </h3>
          <p class="text-slate-600 leading-relaxed">
            {{ benefit.description }}
          </p>
        </div>
      </div>
    </div>
  </div>
</template>
