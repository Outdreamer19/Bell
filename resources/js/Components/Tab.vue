<template>
    <div class="tabs">
      <div class="tab-headers">
        <button
          v-for="(tab, index) in tabs"
          :key="index"
          :class="['tab-header', { active: index === activeTab }]"
          @click="selectTab(index)"
        >
          {{ tab.label }}
        </button>
      </div>
      <div class="tab-content">
        <slot :name="tabs[activeTab]?.name"></slot>
      </div>
    </div>
  </template>
  
  <script setup>
  import { ref } from 'vue'
  
  const props = defineProps({
    tabs: {
      type: Array,
      required: true,
      default: () => []
    }
  })
  
  const activeTab = ref(0)
  
  const selectTab = (index) => {
    activeTab.value = index
  }
  </script>
  
  <style scoped>
  .tabs {
    border-radius: 15px;
    overflow: hidden;
  }
  .tab-headers {
    display: flex;
    background-color: #1E293B;
  }
  .tab-header {
    flex: 1;
    padding: 10px;
    text-align: center;
    cursor: pointer;
    background: none;
    border: none;
    outline: none;
  }
  .tab-header.active {
    font-weight: bold;
    border-bottom: 2px solid #007bff;
    background-color: #2d3645;
  }
  .tab-content {
    padding: 15px;
  }
  </style>
  