<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

const steps = [
  {
    number: '01',
    title: 'Discovery & Strategy',
    body: 'I start by understanding your goals, audience, and constraints. We align on scope, timeline, and success metrics so the solution fits your business.',
    images: ['https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop', 'https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&h=300&fit=crop', 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=400&h=300&fit=crop'],
  },
  {
    number: '02',
    title: 'Design & Architecture',
    body: 'I define the technical architecture and user flows. For products with a UI, I focus on clarity and consistency so the experience feels intuitive.',
    images: ['https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=300&fit=crop', 'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=400&h=300&fit=crop', 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=400&h=300&fit=crop'],
  },
  {
    number: '03',
    title: 'Build & Iterate',
    body: 'Development happens in iterative cycles with regular check-ins. You see progress early and can steer direction without big surprises at the end.',
    images: ['https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=400&h=300&fit=crop', 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=400&h=300&fit=crop', 'https://images.unsplash.com/photo-1504639725590-34d0984388bd?w=400&h=300&fit=crop'],
  },
];

const sectionRef = ref(null);
let ctx;

onMounted(() => {
  if (!sectionRef.value) return;
  ctx = gsap.context(() => {
    const stepEls = sectionRef.value.querySelectorAll('.process-step');
    stepEls.forEach((stepEl) => {
      gsap.from(stepEl, {
        scrollTrigger: {
          trigger: stepEl,
          start: 'top 75%',
          toggleActions: 'play none none reverse',
          markers: false,
          once: false,
        },
        y: 80,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
      });
      const children = stepEl.querySelectorAll('.process-step-children');
      if (children.length) {
        gsap.from(children, {
          scrollTrigger: {
            trigger: stepEl,
            start: 'top 75%',
            toggleActions: 'play none none reverse',
            markers: false,
            once: false,
          },
          y: 30,
          opacity: 0,
          stagger: 0.1,
          duration: 0.6,
          ease: 'power3.out',
          delay: 0.2,
        });
      }
    });
  }, sectionRef);
});

onBeforeUnmount(() => {
  if (ctx) ctx.revert();
});
</script>

<template>
  <section ref="sectionRef" class="process-section">
    <h2 class="mb-4 text-3xl font-semibold tracking-tight text-neutral-900 md:text-4xl">
      Design Process
    </h2>
    <p class="mb-20 max-w-2xl text-neutral-500">
      How I approach projects from idea to launch.
    </p>
    <div class="space-y-24">
      <article
        v-for="(step, index) in steps"
        :key="index"
        class="process-step relative"
      >
        <span
          class="process-step-children absolute -top-4 left-0 text-6xl font-bold text-neutral-900 opacity-20"
          aria-hidden="true"
        >
          {{ step.number }}
        </span>
        <h3 class="process-step-children text-3xl font-semibold tracking-tight text-neutral-900 md:text-4xl">
          {{ step.title }}
        </h3>
        <p class="process-step-children mt-4 max-w-2xl text-neutral-600">
          {{ step.body }}
        </p>
        <div class="process-step-children mt-8 grid grid-cols-1 gap-6 sm:grid-cols-3">
          <img
            v-for="(img, i) in step.images"
            :key="i"
            :src="img"
            :alt="`Step ${step.number} image ${i + 1}`"
            class="h-48 w-full rounded-xl object-cover"
          />
        </div>
      </article>
    </div>
  </section>
</template>
