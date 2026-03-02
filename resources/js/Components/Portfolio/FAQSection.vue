<script setup>
import { ref } from 'vue';

const props = defineProps({
  faqs: {
    type: Array,
    required: true
  }
});

const openFaq = ref(null);

const toggleFaq = (index) => {
  openFaq.value = openFaq.value === index ? null : index;
};
</script>

<template>
  <div class="max-w-screen-xl mx-auto px-6">
    <!-- Section Header -->
    <div class="text-center mb-16">
      <h2 class="text-4xl font-semibold text-slate-900 mb-4">
        Frequently Asked Questions
      </h2>
      <p class="text-xl text-slate-600 max-w-2xl mx-auto">
        Everything you need to know about working with Shane Bell
      </p>
    </div>

    <!-- FAQ List -->
    <div class="max-w-3xl mx-auto space-y-4">
      <div
        v-for="(faq, index) in faqs"
        :key="index"
        class="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm"
      >
        <!-- Question -->
        <button
          @click="toggleFaq(index)"
          class="w-full px-6 py-4 text-left flex justify-between items-center hover:bg-slate-50 transition-colors duration-200"
        >
          <h3 class="text-lg font-medium text-slate-900 pr-4">
            {{ faq.question }}
          </h3>
          <svg
            class="w-5 h-5 text-slate-500 flex-shrink-0 transition-transform duration-200"
            :class="{ 'rotate-180': openFaq === index }"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7"></path>
          </svg>
        </button>

        <!-- Answer -->
        <div
          v-show="openFaq === index"
          class="px-6 pb-4"
        >
          <p class="text-slate-600 leading-relaxed">
            {{ faq.answer }}
          </p>
        </div>
      </div>
    </div>
  </div>
</template>
