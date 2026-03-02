<script setup>
import { Head, router } from '@inertiajs/vue3';
import { onMounted, onBeforeUnmount, nextTick } from 'vue';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import HeaderNav from '@/Components/Portfolio/HeaderNav.vue';
import AboutHero from '@/Components/about/AboutHero.vue';
import ServicesGrid from '@/Components/about/ServicesGrid.vue';
import JourneyTimeline from '@/Components/about/JourneyTimeline.vue';
import TechStack from '@/Components/about/TechStack.vue';
import ProcessSection from '@/Components/about/ProcessSection.vue';
import ContactCTA from '@/Components/about/ContactCTA.vue';
import { killAllTriggers } from '@/utils/scrollAnimations';

gsap.registerPlugin(ScrollTrigger);

gsap.defaults({
  ease: 'power3.out',
  duration: 0.8,
});

const heroImageSrc = '/img/shane-bell.jpg';
const serviceImages = [
  'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80',
  'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=80',
  'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80',
  'https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=800&q=80',
];

function scrollToSection(sectionId) {
  if (sectionId === 'hero') {
    router.visit('/');
    return;
  }
  const el = document.getElementById(sectionId);
  if (el) el.scrollIntoView({ behavior: 'smooth' });
}

onMounted(() => {
  nextTick(() => {
    requestAnimationFrame(() => {
      ScrollTrigger.refresh();
      const fixedWrap = document.getElementById('about-fixed-image-wrap');
      const servicesEl = document.getElementById('services');
      const techEl = document.getElementById('tech');
      if (!fixedWrap || !servicesEl) return;

      const portrait = fixedWrap.querySelector('.about-fixed-img-hero');
      const serviceImgs = fixedWrap.querySelectorAll('.about-fixed-img-service');
      if (!portrait || serviceImgs.length === 0) return;

      gsap.set(serviceImgs, { opacity: 0 });
      gsap.from(portrait, {
        rotationY: -85,
        x: 80,
        opacity: 0,
        duration: 1,
        delay: 0.4,
        ease: 'power3.out',
        transformOrigin: 'right center',
        force3D: true,
      });

      ScrollTrigger.create({
        trigger: servicesEl,
        start: 'top center',
        end: 'bottom center',
        onEnter: () => {
          gsap.to(portrait, { opacity: 0, duration: 0.3 });
          gsap.set(serviceImgs[0], { opacity: 1 });
          for (let i = 1; i < serviceImgs.length; i++) gsap.set(serviceImgs[i], { opacity: 0 });
        },
        onLeaveBack: () => {
          gsap.to(portrait, { opacity: 1, duration: 0.3 });
          gsap.set(serviceImgs, { opacity: 0 });
        },
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: servicesEl,
          start: 'top center',
          end: 'bottom center',
          scrub: true,
        },
      });

      for (let i = 1; i < serviceImgs.length; i++) {
        const t = i / serviceImgs.length;
        tl.to(serviceImgs[i - 1], { opacity: 0, duration: 0.5 }, t);
        tl.to(serviceImgs[i], { opacity: 1, duration: 0.5 }, t);
      }

      // Hide fixed image slot when scrolled past TechStack (no longer in view)
      if (techEl) {
        ScrollTrigger.create({
          trigger: techEl,
          start: 'bottom top',
          end: 'bottom top+=1',
          onEnter: () => gsap.to(fixedWrap, { opacity: 0, visibility: 'hidden', duration: 0.35, ease: 'power2.out' }),
          onLeaveBack: () => gsap.to(fixedWrap, { opacity: 1, visibility: 'visible', duration: 0.35, ease: 'power2.out' }),
        });
      }
    });
  });
});

onBeforeUnmount(() => {
  killAllTriggers(ScrollTrigger);
});
</script>

<template>
  <Head title="About — Shane Bell" />
  <div class="min-h-screen bg-white text-neutral-900">
    <HeaderNav @scroll-to="scrollToSection" />

    <!-- Fixed image slot: portrait in hero zone, swaps to service images when scrolling into #services (desktop only) -->
    <div
      id="about-fixed-image-wrap"
      class="about-fixed-image-slot pointer-events-none fixed top-28 right-6 z-30 hidden w-[min(42vw,380px)] md:right-10 lg:block lg:right-[max(1.5rem,calc((100vw-72rem)/2+1.5rem))]"
      aria-hidden="true"
    >
      <div class="relative aspect-[3/4] w-full overflow-hidden rounded-2xl bg-neutral-200 shadow-xl">
        <img
          :src="heroImageSrc"
          alt=""
          class="about-fixed-img-hero absolute inset-0 h-full w-full object-cover"
        />
        <img
          v-for="(src, i) in serviceImages"
          :key="i"
          :src="src"
          :alt="''"
          class="about-fixed-img-service absolute inset-0 h-full w-full object-cover"
        />
      </div>
    </div>

    <div id="about" class="mx-auto max-w-6xl space-y-32 px-6 md:px-10 py-20 md:py-20">
      <AboutHero />
      <div id="services"><ServicesGrid /></div>
      <div id="journey"><JourneyTimeline /></div>
      <div id="tech"><TechStack /></div>
      <div id="projects"><ProcessSection /></div>
      <div id="benefits"><ContactCTA /></div>
    </div>
  </div>
</template>
