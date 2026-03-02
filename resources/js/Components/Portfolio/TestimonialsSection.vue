<script setup>
const props = defineProps({
  testimonials: {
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
        Client Success Stories
      </h2>
      <p class="text-xl text-slate-600 max-w-2xl mx-auto">
        Real feedback from businesses that have transformed their operations with my solutions
      </p>
    </div>

    <!-- Testimonials Container -->
    <div class="relative">
      <!-- Scrollable Testimonials -->
      <div class="flex space-x-6 overflow-x-auto pb-8 scrollbar-hide">
        <div
          v-for="(testimonial, index) in testimonials"
          :key="index"
          class="min-w-[320px] max-w-sm flex-shrink-0 rounded-2xl bg-white border border-slate-200 shadow-sm p-6 hover:scale-105 hover:shadow-md transition-all duration-300"
        >
          <!-- Quote -->
          <div class="mb-6">
            <svg class="w-8 h-8 text-[#512FEB] mb-4" fill="currentColor" viewBox="0 0 24 24">
              <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/>
            </svg>
            <p class="text-slate-700 italic leading-relaxed">
              "{{ testimonial.quote }}"
            </p>
          </div>

          <!-- Author -->
          <div class="flex items-center space-x-3">
            <div class="w-12 h-12 bg-[#512FEB]/15 rounded-full flex items-center justify-center text-2xl">
              {{ testimonial.avatar }}
            </div>
            <div>
              <h4 class="text-slate-900 font-medium">
                {{ testimonial.author }}
              </h4>
              <p class="text-slate-500 text-sm">
                {{ testimonial.role }}
              </p>
            </div>
          </div>
        </div>
      </div>

      <!-- Scroll Indicators -->
      <div class="flex justify-center space-x-2 mt-8">
        <div
          v-for="(testimonial, index) in testimonials"
          :key="index"
          class="w-2 h-2 bg-slate-300 rounded-full"
        ></div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.scrollbar-hide {
  -ms-overflow-style: none;
  scrollbar-width: none;
}

.scrollbar-hide::-webkit-scrollbar {
  display: none;
}
</style>
