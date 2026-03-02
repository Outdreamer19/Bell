<script setup>
import { ref, onMounted, onUnmounted, computed } from 'vue';
import StickyCardStack from '@/Components/Portfolio/StickyCardStack.vue';

const props = defineProps({
  projects: {
    type: Array,
    required: true
  }
});

defineEmits(['scroll-to']);

const isMobile = ref(false);
const prefersReducedMotion = ref(false);

const disableStack = computed(() => isMobile.value || prefersReducedMotion.value);

function checkReducedMotion() {
  prefersReducedMotion.value = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

function onResize() {
  isMobile.value = window.innerWidth < 1024;
}

onMounted(() => {
  isMobile.value = window.innerWidth < 1024;
  checkReducedMotion();
  window.matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change', checkReducedMotion);
  window.addEventListener('resize', onResize);
});

onUnmounted(() => {
  window.matchMedia('(prefers-reduced-motion: reduce)').removeEventListener('change', checkReducedMotion);
  window.removeEventListener('resize', onResize);
});
</script>

<template>
  <div class="max-w-screen-xl mx-auto px-6">
    <!-- Section Header -->
    <div class="text-center mb-16">
      <h2 class="text-4xl font-semibold text-slate-900 mb-4">
        Featured Projects
      </h2>
      <p class="text-xl text-slate-600 max-w-2xl mx-auto">
        Real solutions I've built that drive business growth and operational efficiency
      </p>
    </div>

    <!-- Sticky stack wrapper – card markup unchanged, only wrapped for scroll effect -->
    <StickyCardStack
      :items="projects"
      sticky-top="100px"
      :covered-scale="0.9"
      :disable-stack="disableStack"
    >
      <template #default="{ item: project }">
        <!-- Your existing project card – no design or styling changes -->
        <div
          class="relative bg-white border border-slate-200 rounded-2xl p-6 hover:scale-105 hover:shadow-md transition-all duration-300 group cursor-pointer hover:border-[#512FEB]/30"
        >
          <!-- Project Icon -->
          <div class="text-4xl mb-4">
            {{ project.image }}
          </div>

          <!-- Project Title -->
          <h3 class="text-xl font-semibold text-slate-900 mb-3">
            {{ project.title }}
          </h3>

          <!-- Project Description -->
          <p class="text-slate-600 mb-4 leading-relaxed">
            {{ project.description }}
          </p>

          <!-- Technologies Used -->
          <div class="mb-4">
            <h4 class="text-sm font-medium text-slate-700 mb-2">Technologies:</h4>
            <div class="flex flex-wrap gap-2">
              <span
                v-for="tech in project.technologies"
                :key="tech"
                class="px-2 py-1 bg-[#512FEB]/15 text-[#512FEB] text-xs rounded-md"
              >
                {{ tech }}
              </span>
            </div>
          </div>

          <!-- Key Features -->
          <div class="mb-4">
            <h4 class="text-sm font-medium text-slate-700 mb-2">Key Features:</h4>
            <ul class="space-y-1">
              <li
                v-for="feature in project.features"
                :key="feature"
                class="text-slate-600 text-sm flex items-center"
              >
                <span class="w-1 h-1 bg-[#512FEB] rounded-full mr-2"></span>
                {{ feature }}
              </li>
            </ul>
          </div>

          <!-- View Project Button -->
          <div class="mt-6">
            <a
              :href="project.link"
              class="inline-flex items-center text-[#512FEB] hover:text-[#6440F2] transition-colors duration-200 font-medium text-sm group"
            >
              <span>View Project</span>
              <svg class="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path>
              </svg>
            </a>
          </div>

          <!-- Gradient Overlay on Hover -->
          <div class="absolute inset-0 rounded-2xl bg-gradient-to-r from-[#512FEB]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
        </div>
      </template>
    </StickyCardStack>

    <!-- Call to Action -->
    <div class="text-center mt-12">
      <p class="text-slate-600 mb-4">
        Have a project in mind? Let's discuss how I can help bring your vision to life.
      </p>
      <button
        @click="$emit('scroll-to', 'contact')"
        class="bg-[#512FEB] hover:bg-[#6440F2] text-white rounded-xl px-6 py-3 flex items-center space-x-2 transition-all duration-200 font-medium mx-auto"
      >
        <span>Start Your Project</span>
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path>
        </svg>
      </button>
    </div>
  </div>
</template>
