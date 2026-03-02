<template>
    <button @click="toggleTheme" class="theme-switch">
      {{ theme === 'dark' ? '🌙' : '☀️' }}
    </button>
  </template>
  
  <script setup>
  import { ref, watch } from 'vue'
  
  const theme = ref(localStorage.getItem('theme') || 'light')
  
  // Apply the saved theme on mount
  if (theme.value === 'dark') {
    document.documentElement.classList.add('dark')
  } else {
    document.documentElement.classList.remove('dark')
  }
  
  const toggleTheme = () => {
    theme.value = theme.value === 'light' ? 'dark' : 'light'
    document.documentElement.classList.toggle('dark', theme.value === 'dark')
    localStorage.setItem('theme', theme.value)
  }
  
  // Optional: Watch the theme for reactive changes
  watch(theme, (newTheme) => {
    console.log(`Theme changed to: ${newTheme}`)
  })
  </script>
  
  <style scoped>
  .theme-switch {
    padding: 0.5rem 1rem;
    font-size: 1rem;
    cursor: pointer;
    background-color: var(--button-bg);
    color: var(--button-color);
    border: none;
    border-radius: 5px;
  }
  :root {
    --button-bg: #f5f5f5;
    --button-color: #333;
  }
  .dark {
    --button-bg: #333;
    --button-color: #f5f5f5;
  }
  </style>
  