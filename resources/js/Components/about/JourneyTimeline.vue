<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

const entries = [
  { role: 'Creative Art Director', company: 'NovaWorks Agency', period: '2023 – Present', href: '#' },
  { role: 'Senior UI/UX Designer', company: 'BrightLabs Digital', period: '2020 – 2023', href: '#' },
  { role: 'Lead Product Designer', company: 'Flow Studio', period: '2017 – 2020', href: '#' },
  { role: 'UX Designer', company: 'Pixel Craft', period: '2014 – 2017', href: '#' },
];

const sectionRef = ref(null);
let ctx;

onMounted(() => {
  if (!sectionRef.value) return;
  ctx = gsap.context(() => {
    gsap.from('.timeline-item', {
      scrollTrigger: {
        trigger: sectionRef.value,
        start: 'top 75%',
        markers: false,
        once: false,
      },
      y: 50,
      opacity: 0,
      stagger: 0.25,
      duration: 0.8,
      ease: 'power3.out',
    });
    gsap.from('.journey-image', {
      scrollTrigger: {
        trigger: sectionRef.value,
        start: 'top 75%',
        markers: false,
        once: false,
      },
      x: 40,
      opacity: 0,
      duration: 0.9,
      delay: 0.2,
      ease: 'power3.out',
    });
  }, sectionRef);
});

onBeforeUnmount(() => {
  ctx?.revert();
});
</script>

<template>
  <section ref="sectionRef" class="timeline-section min-h-screen flex flex-col justify-center py-16 md:py-24">
    <div class="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_minmax(320px,440px)] lg:items-start lg:gap-16">
      <!-- Left column: heading, intro, timeline -->
      <div>
        <h2 class="mb-6 text-3xl font-bold uppercase leading-tight tracking-tight text-neutral-900 md:text-4xl lg:text-[2.5rem]">
          Discover my journey in design
        </h2>
        <p class="mb-12 max-w-2xl text-base leading-relaxed text-neutral-700 md:text-lg">
          From curious creator to full-time designer, my path has been shaped by a passion for crafting purposeful, user-centered digital experiences—blending storytelling, structure, and design into every project.
        </p>
        <div class="space-y-10">
          <div
            v-for="(entry, index) in entries"
            :key="index"
            class="timeline-item"
          >
            <div class="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h3 class="text-lg font-bold uppercase tracking-tight text-neutral-900 md:text-xl">
                {{ entry.role }}
              </h3>
              <a
                :href="entry.href"
                class="text-sm font-medium text-slate-600 transition-colors hover:text-neutral-900 md:text-base"
              >
                {{ entry.company }}
              </a>
            </div>
            <p class="mt-1 text-sm text-neutral-400">
              {{ entry.period }}
            </p>
          </div>
        </div>
      </div>

      <!-- Right column: large rounded image -->
      <div class="relative flex justify-center lg:justify-end">
        <img
          src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80"
          alt="Working on design at desk"
          class="journey-image aspect-[4/5] w-full max-w-md rounded-2xl object-cover shadow-xl lg:max-w-[440px]"
        />
      </div>
    </div>
  </section>
</template>
