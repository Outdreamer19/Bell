<script setup>
import { onMounted } from 'vue';
import gsap from 'gsap';

defineProps({
  name: { type: String, default: 'Shane Bell' },
  intro1: {
    type: String,
    default:
      "I'm a full-stack developer and entrepreneur passionate about crafting meaningful, user-centered digital experiences.",
  },
  intro2: {
    type: String,
    default:
      "With a strong foundation in Laravel, Vue.js, and modern web technologies, I bring ideas to life through thoughtful architecture, smooth interfaces, and scalable solutions.",
  },
  imageSrc: { type: String, default: '/img/shane-bell.jpg' },
  imageAlt: { type: String, default: 'Shane Bell' },
});

const socialLinks = [
  { name: 'X', href: '#', icon: 'x' },
  { name: 'Instagram', href: '#', icon: 'instagram' },
  { name: 'Behance', href: '#', icon: 'behance' },
  { name: 'Dribbble', href: '#', icon: 'dribbble' },
];

onMounted(() => {
  gsap.from('.hero-reveal', {
    y: 60,
    opacity: 0,
    stagger: 0.15,
    duration: 0.8,
    ease: 'power3.out',
  });
});
</script>

<template>
  <section class="grid w-full grid-cols-1 items-start gap-12  md:grid-cols-2 md:gap-16" style="perspective: 1200px;">
    <!-- Left column: text (explicit column 1, row 1 on md+) -->
    <div class="flex flex-col md:col-start-1 md:row-start-1">
      <h1 class="hero-reveal font-['Faculty_Glyphic'] text-5xl font-bold uppercase leading-tight tracking-tight text-neutral-900 md:text-7xl">
        About me
      </h1>
      <p class="hero-reveal mt-8 font-['Faculty_Glyphic'] text-xl font-bold uppercase tracking-tight text-neutral-900 md:text-2xl">
        {{ name }}
      </p>
      <p class="hero-reveal mt-6 max-w-3xl text-lg leading-relaxed text-neutral-600 md:text-xl">
        {{ intro1 }}
      </p>
      <p class="hero-reveal mt-6 max-w-3xl text-lg leading-relaxed text-neutral-600 md:text-xl">
        {{ intro2 }}
      </p>
      <div class="hero-reveal mt-10 flex flex-wrap gap-6">
        <a
          v-for="link in socialLinks"
          :key="link.name"
          :href="link.href"
          :aria-label="link.name"
          class="text-neutral-700 transition-colors hover:text-neutral-900"
        >
          <span class="inline-flex h-6 w-6 items-center justify-center">
            <!-- X (Twitter) -->
            <svg v-if="link.icon === 'x'" class="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
            <!-- Instagram -->
            <svg v-else-if="link.icon === 'instagram'" class="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
            </svg>
            <!-- Behance -->
            <svg v-else-if="link.icon === 'behance'" class="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M22 7h-7v-2h7v2zm1.726 10c-.077 1.216-.728 2.076-2.102 2.076-1.127 0-1.765-.534-2.102-1.378h-.08v1.378h-2.7V7h7.414c2.064 0 3.406 1.136 3.406 2.98 0 1.5-.9 2.5-2.2 2.5-1.2 0-1.9-.6-2.2-1.4h-2.438c.15 1.2 1.2 2.4 3.2 2.4 2.2 0 3.6-1.4 3.6-3.8 0-2.4-1.4-3.8-3.5-3.8-2 0-3.4 1.4-3.5 3.5zm-6.226-2.5h4.5c.9 0 1.5-.5 1.5-1.3s-.6-1.3-1.5-1.3h-4.5v2.6zm0-4.2h4.2c.8 0 1.3-.5 1.3-1.2 0-.7-.5-1.2-1.3-1.2h-4.2v2.4zM5.2 2C2.9 2 1 3.9 1 6.2s1.9 4.2 4.2 4.2c2.3 0 4.2-1.9 4.2-4.2S7.5 2 5.2 2zM5.2 8.4C3.9 8.4 2.8 7.3 2.8 6s1-2.4 2.2-2.4 2.2 1 2.2 2.4-1 2.4-2.2 2.4zM1 19h7v-2.4H1V19z" />
            </svg>
            <!-- Dribbble -->
            <svg v-else-if="link.icon === 'dribbble'" class="h-5 w-5" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 24C5.385 24 0 18.615 0 12S5.385 0 12 0s12 5.385 12 12-5.385 12-12 12zm10.12-10.358c-.35-.11-3.17-.953-6.384-.438 1.34 3.684 1.887 6.684 1.992 7.308 2.3-1.555 3.936-4.02 4.395-6.87zm-6.115 7.808c-.153-.9-.75-4.032-2.19-7.77l-.066.02c-5.79 2.015-7.86 6.025-8.04 6.4 1.73 1.358 3.92 2.166 6.29 2.166 1.42 0 2.77-.29 4-.814zm-11.62-2.58c.24-.4 2.15-3.51 5.99-5.017.06-.02.12-.04.18-.06-.34-.69-.72-1.36-1.14-2.01-3.62.96-6.45 3.6-7.4 6.5.01.02.01.04.02.06.35.12 2.35.8 5.01 2.02-.08.16-.16.33-.24.5-.09.18-.18.36-.27.54-2.68-1.01-4.53-1.77-4.89-1.94-.02-.01-.03-.02-.05-.03zM7 2.18c-.02.02-.04.04-.06.07 2.5 1.17 4.54 3 5.96 5.27.08.14.16.28.23.43.63-.22 1.27-.4 1.91-.54.66-.15 1.32-.26 1.98-.33-.96-2.62-2.4-4.94-4.25-6.78-.38-.38-.78-.73-1.2-1.07-.02 0-.04-.01-.06-.02-.01 0-.02-.01-.03-.01zM2.34 12c-.01-.8.1-1.57.27-2.32.55 1.24 1.38 2.34 2.42 3.22.02.01.04.03.06.04-.1.6-.22 1.2-.36 1.8-.66 3.68-2.26 6.9-4.54 9.21.01-.02.01-.04.02-.06.18-.67.35-1.35.51-2.03-.7-.33-1.39-.72-2.06-1.16-.01 0-.02-.01-.03-.01z" />
            </svg>
          </span>
        </a>
      </div>
    </div>

    <!-- Right column: portrait on mobile/tablet; spacer on desktop (fixed slot in About.vue shows image) -->
    <div class="about-hero-image flex justify-center md:col-start-2 md:row-start-1 md:justify-end">
      <img
        :src="imageSrc"
        :alt="imageAlt"
        class="w-full max-w-md rounded-2xl object-cover shadow-xl md:max-w-lg lg:hidden"
      />
      <div class="hidden w-full max-w-md aspect-[3/4] lg:block lg:max-w-[380px]" aria-hidden="true" />
    </div>
  </section>
</template>
