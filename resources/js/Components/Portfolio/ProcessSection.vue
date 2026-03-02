<script setup>
const props = defineProps({
  title: {
    type: String,
    required: true
  },
  subtitle: {
    type: String,
    required: true
  },
  steps: {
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
        {{ title }}
      </h2>
      <p class="text-xl text-slate-600 max-w-2xl mx-auto">
        {{ subtitle }}
      </p>
    </div>

    <!-- Process Steps Grid -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
      <div
        v-for="(step, index) in steps"
        :key="index"
        class="relative rounded-2xl bg-white border border-slate-200 shadow-sm p-8 hover:shadow-md hover:border-slate-300 transition-all duration-300 group"
      >
        <!-- Step Number -->
        <div class="absolute -top-4 left-8 w-8 h-8 bg-[#512FEB] rounded-full flex items-center justify-center text-white font-bold text-sm">
          {{ index + 1 }}
        </div>

        <!-- Icon -->
        <div class="text-4xl mb-6 mt-4">
          {{ step.icon }}
        </div>

        <!-- Title -->
        <h3 class="text-xl font-semibold text-slate-900 mb-4">
          {{ step.title }}
        </h3>

        <!-- Description -->
        <p class="text-slate-600 leading-relaxed">
          {{ step.description }}
        </p>

        <!-- Hover Effect -->
        <div class="absolute inset-0 rounded-2xl border border-slate-200 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
      </div>
    </div>

    <!-- Connecting Lines (Desktop Only) -->
    <div class="hidden md:block relative mt-8">
      <div class="absolute top-1/2 left-1/3 w-1/3 h-0.5 bg-gradient-to-r from-[#512FEB]/50 to-[#512FEB]/50"></div>
      <div class="absolute top-1/2 left-2/3 w-1/3 h-0.5 bg-gradient-to-r from-[#512FEB]/50 to-[#512FEB]/50"></div>
    </div>
  </div>
</template>
