<script setup>
const emit = defineEmits(['scroll-to']);
</script>

<template>
  <div class="relative overflow-hidden">
    <!-- Background Elements -->
    <div class="absolute inset-0">
      <!-- Purple spotlight -->
      <div class="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-radial from-[#512FEB]/30 to-transparent rounded-full blur-3xl"></div>
      
      <!-- Additional glow -->
      <div class="absolute top-1/4 right-1/4 w-[400px] h-[400px] bg-gradient-radial from-[#512FEB]/20 to-transparent rounded-full blur-2xl"></div>
    </div>

    <!-- Content -->
    <div class="relative z-10 max-w-screen-xl mx-auto px-6 text-center py-24">
      <!-- Heading -->
      <h2 class="text-4xl md:text-5xl font-semibold text-slate-900 mb-6 max-w-4xl mx-auto leading-tight">
        Ready to build your next digital solution?
      </h2>
      
      <!-- Subtext -->
      <p class="text-xl text-slate-600 mb-8 max-w-2xl mx-auto">
        From Invoicefeed to e-commerce platforms, I've helped businesses scale their digital presence. Let's discuss your project.
      </p>
      
      <!-- CTA Button -->
      <button
        @click="$emit('scroll-to', 'contact')"
        class="inline-flex items-center px-8 py-4 bg-[#512FEB] hover:bg-[#6440F2] text-white rounded-xl font-medium text-lg transition-all duration-200 shadow-lg shadow-[#512FEB]/25 hover:shadow-[#512FEB]/40 transform hover:scale-105"
      >
        <span>Schedule a Quick Call</span>
        <svg class="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path>
        </svg>
      </button>
      
      <!-- Sub-caption -->
      <p class="text-slate-500 text-sm mt-4">
        It's free • No commitment • 30 minutes
      </p>
    </div>
  </div>
</template>

<style scoped>
.bg-gradient-radial {
  background: radial-gradient(circle, var(--tw-gradient-stops));
}
</style>
