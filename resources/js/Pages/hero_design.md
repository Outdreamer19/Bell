To match the Radison hero section, describe the background as a deep gradient that blends a near‑black charcoal with a very dark blue or indigo (#0D0D0D → #06021B), giving a subtle night‑sky feel. Over this base, small white dots move slowly in elliptical orbits, reminiscent of stars or particles swirling in a nebula. The particles fade in and out, and their motion is gentle rather than frenetic, so they don’t distract from the headline.

In Vue 3 you can achieve this effect in two ways:

Using a particle library – Libraries like tsparticles have a Vue 3 wrapper. You could install vue3-particles, set the canvas to cover the hero section, and configure particles with a dark background and white dots. The library supports custom movement patterns so you can adjust speed, direction and opacity.

bash
Copy
npm install tsparticles-engine vue3-particles
In your HeroSection.vue:

vue
Copy
<template>
  <div class="relative min-h-screen bg-gradient-to-b from-[#0D0D0D] to-[#06021B] flex items-center justify-center text-center">
    <Particles id="tsparticles" :options="particlesOptions" class="absolute inset-0 z-0"/>
    <!-- your hero content goes here -->
    <div class="relative z-10">
      <small class="badge">Radison – AI Automation Partner</small>
      <h1 class="text-6xl font-bold text-white">Transforming workflows...</h1>
      <!-- Buttons -->
    </div>
  </div>
</template>

<script setup>
import { Particles } from 'vue3-particles';

const particlesOptions = {
  fullScreen: { enable: false }, // we control size via CSS
  background: { color: '#06021B' },
  particles: {
    color: { value: '#ffffff' },
    number: { value: 60, density: { enable: true, area: 800 } },
    opacity: { value: 0.6, random: { enable: true, minimumValue: 0.3 } },
    size: { value: 3, random: { enable: true, minimumValue: 1 } },
    move: { enable: true, speed: 0.2, direction: 'none', outMode: 'bounce' },
  },
};
</script>


To refine the effect further and get closer to Radison’s “swirling stars,” you can tune the particle behaviour beyond a simple random motion:

Customising tsparticles for a swirling orbit
tsparticles supports path movement if you load the appropriate plugin. You can create a path function that defines elliptical or circular orbits around a virtual centre:

bash
npm install tsparticles-path-curves

import { loadCurvesPath } from "tsparticles-path-curves";
import { loadFull } from "tsparticles";
import { onMounted } from 'vue';

onMounted(async () => {
  await loadFull(tsParticles);     // load core library
  await loadCurvesPath(tsParticles); // load curve path plugin
});
Then define an orbiting path in your options:

js
Copy
const particlesOptions = {
  fullScreen: { enable: false },
  background: { color: '#06021B' },
  particles: {
    color: { value: '#ffffff' },
    number: { value: 80, density: { enable: true, area: 800 } },
    opacity: { value: 0.7, random: { enable: true, minimumValue: 0.3 } },
    size: { value: 2, random: { enable: true, minimumValue: 1 } },
    move: {
      enable: true,
      speed: 0.3,
      path: {
        enable: true,
        options: {
          type: "circle",      // use circles for orbital paths
          radius: 80,
          center: { x: 50, y: 50 }, // percent values relative to the canvas
          clockwise: true
        }
      }
    }
  }
};
This will cause the particles to move along small circular paths around the specified centre, giving a subtle orbital swirl. You can play with the radius, speed and number values to achieve the desired density and motion.
