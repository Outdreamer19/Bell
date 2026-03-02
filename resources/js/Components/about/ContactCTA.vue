<script setup>
import { onMounted, onBeforeUnmount } from 'vue';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

let ctx;

onMounted(() => {
  ctx = gsap.context(() => {
    gsap.from('.cta-section', {
      scrollTrigger: {
        trigger: '.cta-section',
        start: 'top 85%',
        markers: false,
        once: false,
      },
      y: 50,
      opacity: 0,
      duration: 0.8,
      ease: 'power3.out',
    });
  });
});

onBeforeUnmount(() => {
  if (ctx) ctx.revert();
});
</script>

<template>
  <section class="cta-section text-center">
    <h2 class="text-4xl font-semibold tracking-tight text-neutral-900 md:text-5xl">
      Let's work together
    </h2>
    <p class="mx-auto mt-4 max-w-xl text-neutral-500">
      Have a project in mind? Get in touch and we can discuss how I can help.
    </p>
    <form class="mx-auto mt-12 max-w-md space-y-4" @submit.prevent="">
      <input
        type="text"
        placeholder="Your name"
        class="w-full rounded-xl border border-neutral-300 px-4 py-3 text-neutral-900 placeholder-neutral-400 transition-shadow focus:border-neutral-900 focus:outline-none focus:ring-2 focus:ring-neutral-900 focus:ring-offset-2"
      />
      <input
        type="email"
        placeholder="Email"
        class="w-full rounded-xl border border-neutral-300 px-4 py-3 text-neutral-900 placeholder-neutral-400 transition-shadow focus:border-neutral-900 focus:outline-none focus:ring-2 focus:ring-neutral-900 focus:ring-offset-2"
      />
      <button
        type="submit"
        class="w-full rounded-xl bg-neutral-900 px-4 py-3 font-medium text-white transition-opacity hover:opacity-90"
      >
        Send message
      </button>
    </form>
  </section>
</template>
