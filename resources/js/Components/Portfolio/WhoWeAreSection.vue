<script setup>
const props = defineProps({
  title: {
    type: String,
    required: true
  },
  description: {
    type: String,
    required: true
  }
});
</script>

<template>
  <div class="max-w-screen-xl mx-auto px-6">
    <div class="text-center">
      <!-- Section Title -->
      <h2 class="text-3xl md:text-4xl font-semibold text-slate-900 mb-6">
        {{ title }}
      </h2>
      
      <!-- Description -->
      <p class="mt-4 max-w-3xl mx-auto text-lg md:text-xl text-slate-600 leading-relaxed">
        {{ description }}
      </p>
      
      <!-- Decorative Element -->
      <div class="mt-12 flex justify-center">
        <div class="w-24 h-1 bg-gradient-to-r from-transparent via-[#512FEB] to-transparent rounded-full"></div>
      </div>
    </div>
  </div>
</template>
