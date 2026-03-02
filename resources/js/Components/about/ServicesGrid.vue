<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

const services = [
  {
    title: 'Web Application Development',
    description: 'Full-stack web applications built with Laravel, Vue.js, and modern technologies for businesses of all sizes.',
  },
  {
    title: 'E-commerce Solutions',
    description: 'Custom e-commerce platforms and integrations that drive sales and enhance customer experience.',
  },
  {
    title: 'Business Process Automation',
    description: 'Streamlining operations with custom software solutions like Invoicefeed for invoicing and business management.',
  },
  {
    title: 'API Development & Integration',
    description: 'RESTful APIs and third-party integrations that connect your business systems seamlessly.',
  },
];

const sectionRef = ref(null);
let ctx;

onMounted(() => {
  if (!sectionRef.value) return;
  ctx = gsap.context(() => {
    const cards = sectionRef.value.querySelectorAll('.service-card');
    gsap.from(cards, {
      scrollTrigger: {
        trigger: sectionRef.value,
        start: 'top 80%',
        markers: false,
        once: false,
      },
      y: 40,
      opacity: 0,
      stagger: 0.2,
      duration: 0.8,
      ease: 'power3.out',
    });
  }, sectionRef);
});

onBeforeUnmount(() => {
  if (ctx) ctx.revert();
});
</script>

<template>
  <section ref="sectionRef" class="services-section min-h-screen flex flex-col justify-center py-16 md:py-24">
    <h2 class="mb-4 text-3xl font-semibold tracking-tight text-neutral-900 md:text-4xl">
      What I can do for you
    </h2>
    <p class="mb-16 max-w-2xl text-neutral-500">
      As a full-stack developer, I craft digital experiences that connect with users and drive real business results.
    </p>

    <div class="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
      <div
        v-for="(service, index) in services"
        :key="index"
        class="service-card space-y-4 transition-all duration-300"
      >
        <span class="text-sm font-medium text-neutral-400">{{ index + 1 }}.</span>
        <h3 class="text-xl font-semibold tracking-tight text-neutral-900">
          {{ service.title }}
        </h3>
        <p class="text-neutral-600">
          {{ service.description }}
        </p>
      </div>
    </div>
  </section>
</template>
