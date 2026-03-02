<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

const tools = [
  {
    name: 'Framer',
    description: 'My creative playground for building interactive and responsive websites—fast, flexible, and no code.',
    icon: 'F',
    iconBg: 'bg-neutral-900',
  },
  {
    name: 'Figma',
    description: 'Where I connect, share insights, and grow within the design and Framer community.',
    icon: 'F',
    iconBg: 'bg-neutral-900',
  },
  {
    name: 'X',
    description: 'My go-to for UI/UX design—perfect for wireframing, prototyping, and collaborating in real time.',
    icon: 'X',
    iconBg: 'bg-neutral-900',
  },
  {
    name: 'Spline',
    description: 'My tool for bringing 3D visuals into the web—perfect for adding playful, interactive depth to projects.',
    icon: 'S',
    iconBg: 'bg-neutral-900',
  },
  {
    name: 'Lemon Squeezy',
    description: 'My trusted solution for managing payments and licensing digital products effortlessly.',
    icon: 'L',
    iconBg: 'bg-neutral-900',
  },
];

const sectionRef = ref(null);
const profileImageSrc = '/img/shane-bell.jpg';
let ctx;

onMounted(() => {
  if (!sectionRef.value) return;
  ctx = gsap.context(() => {
    gsap.from('.tech-tool-item', {
      scrollTrigger: {
        trigger: sectionRef.value,
        start: 'top 75%',
        markers: false,
        once: false,
      },
      y: 36,
      opacity: 0,
      stagger: 0.12,
      duration: 0.7,
      ease: 'power3.out',
    });
    gsap.from('.tech-stack-image', {
      scrollTrigger: {
        trigger: sectionRef.value,
        start: 'top 75%',
        markers: false,
        once: false,
      },
      x: 40,
      opacity: 0,
      duration: 0.9,
      delay: 0.15,
      ease: 'power3.out',
    });
  }, sectionRef);
});

onBeforeUnmount(() => {
  ctx?.revert();
});
</script>

<template>
  <section ref="sectionRef" class="tech-section min-h-screen flex flex-col justify-center py-16 md:py-24">
    <div class="grid grid-cols-1 gap-12 lg:grid-cols-[1fr_minmax(320px,440px)] lg:items-start lg:gap-16">
      <!-- Left column: heading (with profile pic), intro, tools list -->
      <div>
        <div class="mb-6 flex flex-wrap items-center gap-0">
          <h2 class="text-3xl font-bold uppercase leading-tight tracking-tight text-neutral-900 md:text-4xl lg:text-[2.5rem]">
            My tech stack
          </h2>
          <img
            :src="profileImageSrc"
            alt=""
            class="tech-stack-avatar -ml-2 h-12 w-12 shrink-0 rounded-full object-cover ring-2 ring-white shadow-md md:-ml-3 md:h-14 md:w-14"
            aria-hidden="true"
          />
        </div>
        <p class="mb-12 max-w-2xl text-base leading-relaxed text-neutral-600 md:text-lg">
          I build with intention. Framer for fast, interactive web design. Figma for clean interfaces. Notion and X for content. Each tool supports how I think, design.
        </p>
        <div class="space-y-0">
          <div
            v-for="(tool, index) in tools"
            :key="index"
            class="tech-tool-item border-b border-neutral-200/80 py-8 first:pt-0 last:border-b-0 last:pb-0"
          >
            <div class="flex gap-4">
              <div
                :class="[tool.iconBg]"
                class="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg text-lg font-bold text-white"
                aria-hidden="true"
              >
                {{ tool.icon }}
              </div>
              <div class="min-w-0 flex-1">
                <h3 class="text-lg font-bold tracking-tight text-neutral-900 md:text-xl">
                  {{ tool.name }}
                </h3>
                <p class="mt-2 text-sm leading-relaxed text-neutral-500 md:text-base">
                  {{ tool.description }}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Right column: desk/workspace image -->
      <div class="relative flex justify-center lg:justify-end">
        <img
          src="https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?w=800&q=80"
          alt="Workspace and desk setup"
          class="tech-stack-image aspect-[4/5] w-full max-w-md rounded-2xl object-cover shadow-xl lg:max-w-[440px]"
        />
      </div>
    </div>
  </section>
</template>
