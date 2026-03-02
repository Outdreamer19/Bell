<script setup>
import { computed } from 'vue';

const props = defineProps({
  plans: {
    type: Array,
    required: true
  },
  isAnnual: {
    type: Boolean,
    default: false
  }
});

const emit = defineEmits(['update:isAnnual']);

const toggleBilling = () => {
  emit('update:isAnnual', !props.isAnnual);
};

const formatPrice = (price) => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(price);
};
</script>

<template>
  <div class="max-w-screen-xl mx-auto px-6">
    <!-- Section Header -->
    <div class="text-center mb-16">
      <h2 class="text-4xl font-semibold text-slate-900 mb-4">
        Project Pricing
      </h2>
      <p class="text-xl text-slate-600 max-w-2xl mx-auto mb-8">
        Transparent pricing for custom web applications and digital solutions
      </p>

      <!-- Billing Toggle -->
      <div class="flex items-center justify-center space-x-4">
        <span class="text-slate-600">Monthly</span>
        <button
          @click="toggleBilling"
          class="relative w-16 h-8 bg-[#512FEB] rounded-full p-1 transition-all duration-300"
        >
          <div
            class="w-6 h-6 bg-white rounded-full transition-transform duration-300 shadow"
            :class="isAnnual ? 'transform translate-x-8' : 'transform translate-x-0'"
          ></div>
        </button>
        <span class="text-slate-600">Annual</span>
        <span class="text-[#512FEB] text-sm font-medium">Save 10%</span>
      </div>
    </div>

    <!-- Plans Grid -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-8">
      <div
        v-for="(plan, index) in plans"
        :key="index"
        class="relative rounded-2xl bg-white border border-slate-200 shadow-sm p-8 transition-all duration-300 hover:scale-105 hover:shadow-md"
        :class="[
          plan.recommended 
            ? 'ring-2 ring-[#512FEB] shadow-lg shadow-[#512FEB]/15' 
            : 'hover:ring-1 hover:ring-slate-300'
        ]"
      >
        <!-- Recommended Badge -->
        <div
          v-if="plan.recommended"
          class="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-[#512FEB] text-white px-4 py-1 rounded-full text-sm font-medium"
        >
          Recommended
        </div>

        <!-- Plan Name -->
        <h3 class="text-2xl font-semibold text-slate-900 mb-4">
          {{ plan.name }}
        </h3>

        <!-- Price -->
        <div class="mb-6">
          <div class="flex items-baseline">
            <span class="text-4xl font-bold text-slate-900">
              {{ formatPrice(isAnnual ? plan.annualPrice : plan.monthlyPrice) }}
            </span>
            <span class="text-slate-600 ml-2">
              {{ isAnnual ? '/year' : '/month' }}
            </span>
          </div>
        </div>

        <!-- Features List -->
        <ul class="space-y-3 mb-8">
          <li
            v-for="(feature, featureIndex) in plan.features"
            :key="featureIndex"
            class="flex items-center space-x-3"
          >
            <svg class="w-5 h-5 text-[#512FEB] flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
            </svg>
            <span class="text-slate-700">{{ feature }}</span>
          </li>
        </ul>

        <!-- CTA Button -->
        <button
          class="w-full rounded-xl px-6 py-3 font-medium transition-all duration-200"
          :class="[
            plan.recommended 
              ? 'bg-[#512FEB] hover:bg-[#6440F2] text-white shadow-lg shadow-[#512FEB]/25 hover:shadow-[#512FEB]/40' 
              : 'bg-slate-100 hover:bg-slate-200 text-slate-800'
          ]"
        >
          Choose {{ plan.name }}
        </button>
      </div>
    </div>
  </div>
</template>
