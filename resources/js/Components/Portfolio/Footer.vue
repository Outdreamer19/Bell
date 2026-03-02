<script setup>
const emit = defineEmits(['scroll-to']);

const socialLinks = [
  {
    name: 'LinkedIn',
    icon: 'linkedin',
    url: 'https://linkedin.com/in/shanebell'
  },
  {
    name: 'GitHub',
    icon: 'github',
    url: 'https://github.com/shanebell'
  },
  {
    name: 'Email',
    icon: 'mail',
    url: 'mailto:shane@shanebell.dev'
  }
];

const quickLinks = [
  { name: 'About', id: 'about' },
  { name: 'Services', id: 'services' },
  { name: 'Projects', id: 'projects' },
  { name: 'Contact', id: 'contact' }
];

const pageLinks = [
  { name: 'Home', id: 'hero' },
  { name: 'Portfolio', url: '#' },
  { name: 'Blog', url: '#' },
  { name: 'Resume', url: '#' }
];

const scrollToSection = (sectionId) => {
  emit('scroll-to', sectionId);
};
</script>

<template>
  <footer class="bg-white border-t border-slate-200">
    <!-- Main Footer Content -->
    <div class="max-w-screen-xl mx-auto px-6 py-12">
      <div class="grid grid-cols-1 md:grid-cols-4 gap-8">
        <!-- Brand Section -->
        <div class="md:col-span-2">
          <div class="flex items-center space-x-2 mb-4">
            <div class="w-8 h-8 bg-[#512FEB] rounded-lg flex items-center justify-center">
              <span class="text-white font-bold text-lg">SB</span>
            </div>
            <span class="text-slate-900 font-semibold text-xl">Shane Bell</span>
          </div>
          <p class="text-slate-600 mb-6 max-w-md">
            Full-stack developer and entrepreneur specializing in business automation, e-commerce platforms, and custom web applications that drive measurable business growth.
          </p>
          
          <!-- Social Links -->
          <div class="flex space-x-4">
            <a
              v-for="social in socialLinks"
              :key="social.name"
              :href="social.url"
              target="_blank"
              rel="noopener noreferrer"
              class="w-10 h-10 bg-slate-100 hover:bg-[#512FEB] rounded-lg flex items-center justify-center transition-all duration-200 group"
            >
              <svg class="w-5 h-5 text-slate-600 group-hover:text-white" fill="currentColor" viewBox="0 0 24 24">
                <!-- LinkedIn -->
                <path v-if="social.icon === 'linkedin'" d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                <!-- GitHub -->
                <path v-else-if="social.icon === 'github'" d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                <!-- Twitter -->
                <path v-else-if="social.icon === 'twitter'" d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                <!-- Email -->
                <path v-else-if="social.icon === 'mail'" d="M0 3v18h24V3H0zm21.518 2L12 12.713 2.482 5h19.036zM2 19V7.183l10 8.104 10-8.104V19H2z"/>
              </svg>
            </a>
          </div>
        </div>

        <!-- Quick Links -->
        <div>
          <h3 class="text-slate-900 font-semibold mb-4">Quick Links</h3>
          <ul class="space-y-2">
            <li v-for="link in quickLinks" :key="link.name">
              <button
                @click="scrollToSection(link.id)"
                class="text-slate-600 hover:text-slate-900 transition-colors duration-200"
              >
                {{ link.name }}
              </button>
            </li>
          </ul>
        </div>

        <!-- Page Links -->
        <div>
          <h3 class="text-slate-900 font-semibold mb-4">Pages</h3>
          <ul class="space-y-2">
            <li v-for="link in pageLinks" :key="link.name">
              <a
                v-if="link.url"
                :href="link.url"
                class="text-slate-600 hover:text-slate-900 transition-colors duration-200"
              >
                {{ link.name }}
              </a>
              <button
                v-else
                @click="scrollToSection(link.id)"
                class="text-slate-600 hover:text-slate-900 transition-colors duration-200"
              >
                {{ link.name }}
              </button>
            </li>
          </ul>
        </div>
      </div>
    </div>

    <!-- Bottom Bar -->
    <div class="border-t border-slate-200 py-6">
      <div class="max-w-screen-xl mx-auto px-6">
        <div class="flex flex-col md:flex-row items-center justify-between space-y-4 md:space-y-0">
          <!-- Copyright -->
          <div class="text-slate-500 text-sm">
            © 2024 Shane Bell. All rights reserved.
          </div>

          <!-- Template Credit -->
          <div class="flex items-center space-x-4 text-sm">
            <span class="text-slate-500">Built with</span>
            <a
              href="https://laravel.com"
              target="_blank"
              rel="noopener noreferrer"
              class="text-[#512FEB] hover:text-[#6440F2] transition-colors duration-200"
            >
              Laravel
            </a>
            <span class="text-slate-500">+</span>
            <a
              href="https://vuejs.org"
              target="_blank"
              rel="noopener noreferrer"
              class="text-[#512FEB] hover:text-[#6440F2] transition-colors duration-200"
            >
              Vue.js
            </a>
          </div>
        </div>
      </div>
    </div>
  </footer>
</template>
