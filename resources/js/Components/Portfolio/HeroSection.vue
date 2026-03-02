<script setup>
import { ref, onMounted, onUnmounted, nextTick } from 'vue';

const props = defineProps({
  name: {
    type: String,
    default: 'Shane Bell'
  },
  headlineLeft: {
    type: String,
    default: 'FULL STACK'
  },
  headlineRight: {
    type: String,
    default: 'DEVELOPER'
  },
  subheading: {
    type: String,
    required: true
  },
  ctaLabel: {
    type: String,
    default: 'Hi'
  },
  initials: {
    type: String,
    default: 'SB'
  },
  landingZoneRef: {
    type: Object,
    default: null
  },
  aboutMeSectionRef: {
    type: Object,
    default: null
  },
  aboutMeLandingRef: {
    type: Object,
    default: null
  }
});

const emit = defineEmits(['scroll-to', 'update:fixedCardVisible']);

const scrollFlipSection = ref(null);
const CARD_HEIGHT = 420;
const CARD_WIDTH = 360;
const PHASE1_VH = 100;   // hero → services: card moves to right and lands
const TOTAL_FLIP_VH = 180; // scroll over which 360° flip runs (hinged bottom-right)
const PHASE3_SCROLL_VH = 120;

const flipProgress = ref(0);       // 0→1 over phase1 (scale, transformOrigin)
const totalFlipProgress = ref(0);  // 0→1 over TOTAL_FLIP_VH (rotateY 360°)
const phase3Progress = ref(0);    // 0→1 in about me (tilt)
const cardTopPx = ref(0);
const cardLeftPx = ref(null);
const fixedCardVisible = ref(true);

/** Hi button: alternate between "Hi" and waving hand */
const showWave = ref(false);
let waveInterval;

function updateScrollFlip() {
  const section = scrollFlipSection.value;
  if (!section) return;
  const rect = section.getBoundingClientRect();
  const viewportHeight = window.innerHeight;
  const viewportWidth = window.innerWidth;
  const scrolledFromHero = Math.max(0, -rect.top);

  const phase1Px = (PHASE1_VH / 100) * viewportHeight;
  const totalFlipPx = (TOTAL_FLIP_VH / 100) * viewportHeight;
  const phase3ScrollPx = (PHASE3_SCROLL_VH / 100) * viewportHeight;

  flipProgress.value = Math.max(0, Math.min(1, scrolledFromHero / phase1Px));
  totalFlipProgress.value = Math.max(0, Math.min(1, scrolledFromHero / totalFlipPx));

  const centerTop = (viewportHeight - CARD_HEIGHT) / 2;
  const centerX = viewportWidth / 2;
  const landingEl = props.landingZoneRef?.value;
  const landingRect = landingEl ? landingEl.getBoundingClientRect() : null;
  let landingTop = landingRect ? landingRect.top : centerTop + viewportHeight * 0.4;
  landingTop = Math.min(landingTop, viewportHeight - CARD_HEIGHT - 24);

  const aboutMeSection = props.aboutMeSectionRef?.value;
  const aboutMeLanding = props.aboutMeLandingRef?.value;
  const aboutMeRect = aboutMeSection ? aboutMeSection.getBoundingClientRect() : null;
  const aboutMeLandingRect = aboutMeLanding ? aboutMeLanding.getBoundingClientRect() : null;

  let p3 = 0;
  if (aboutMeRect && aboutMeLandingRect && aboutMeRect.top <= viewportHeight) {
    const phase3Scrolled = Math.max(0, -aboutMeRect.top);
    p3 = Math.min(1, phase3Scrolled / phase3ScrollPx);
  }
  phase3Progress.value = p3;

  // Visibility: card only when viewport is in hero → about me range (no other flags)
  const heroRect = section.getBoundingClientRect();
  if (aboutMeSection && aboutMeRect) {
    fixedCardVisible.value = heroRect.top <= viewportHeight && aboutMeRect.bottom >= 0;
  } else {
    fixedCardVisible.value = heroRect.bottom >= 0 && heroRect.top <= viewportHeight;
  }
  emit('update:fixedCardVisible', fixedCardVisible.value);

  // Journey: segment 1 = hero→services (move + land), segment 2 = services→about me (y only, x fixed)
  const totalJourneyPx = phase1Px + phase3ScrollPx;
  const journeyProgress = Math.min(1, scrolledFromHero / totalJourneyPx);
  const segment1End = phase1Px / totalJourneyPx;

  const servicesRightX = landingRect ? landingRect.right - CARD_WIDTH / 2 : centerX;

  let top;
  let x;
  if (journeyProgress <= segment1End || !landingRect) {
    const t = segment1End <= 0 ? 1 : Math.min(1, journeyProgress / segment1End);
    top = (1 - t) * centerTop + t * landingTop;
    x = (1 - t) * centerX + t * servicesRightX;
    cardTopPx.value = top;
    cardLeftPx.value = x;
  } else if (landingRect && aboutMeLandingRect) {
    const t = (1 - segment1End) <= 0 ? 1 : Math.min(1, (journeyProgress - segment1End) / (1 - segment1End));
    top = (1 - t) * landingRect.top + t * aboutMeLandingRect.top;
    cardTopPx.value = top;
    // Keep x unchanged so card stays on same x-axis through about me
  } else {
    cardTopPx.value = landingRect ? landingRect.top : landingTop;
    cardLeftPx.value = servicesRightX;
  }
}

onMounted(() => {
  window.addEventListener('scroll', updateScrollFlip, { passive: true });
  updateScrollFlip();
  nextTick(updateScrollFlip);
  requestAnimationFrame(() => updateScrollFlip());
  waveInterval = setInterval(() => {
    showWave.value = !showWave.value;
  }, 4500);
});

onUnmounted(() => {
  window.removeEventListener('scroll', updateScrollFlip);
  if (waveInterval) clearInterval(waveInterval);
});
</script>

<template>
  <!-- Minimal height; flip/move progress is driven by 100vh scroll so no white space below hero -->
  <section
    ref="scrollFlipSection"
    data-testid="hero-section"
    class="w-full bg-white"
    style="height: 120vh;"
  >
    <div
      class="sticky top-0 flex min-h-screen flex-col items-center justify-center px-6 py-20"
      style="perspective: 1000px;"
    >
      <!-- Name above -->
      <p class="mb-4 text-xs font-medium uppercase tracking-[0.2em] text-slate-500">
        {{ name }}
      </p>

      <!-- Split headline + central CARD (front = portrait, back = initials only; card moves down into section below) -->
      <div class="flex w-full max-w-6xl flex-1 flex-col items-center justify-center gap-6 lg:flex-row lg:gap-12">
        <h1 class="order-2 text-center text-4xl font-bold uppercase tracking-tight text-slate-900 lg:order-1 lg:flex-1 lg:text-left lg:text-5xl xl:text-6xl">
          {{ headlineLeft }}
        </h1>

        <!-- Spacer keeps hero layout; actual card is position:fixed and moves to landing zone -->
        <div
          class="order-1 flex items-center justify-center lg:order-2 lg:flex-shrink-0 w-[320px] min-h-[380px] md:w-[360px] md:min-h-[420px]"
          aria-hidden="true"
        >
          <!-- Card is rendered fixed below, so it can leave the hero and land in section -->
        </div>

        <!-- Card: fixed; hinge bottom-right, moves to right of Services then into About Me -->
        <Teleport to="body">
          <div
            v-show="fixedCardVisible"
            data-testid="hero-flip-card"
            class="fixed z-40 w-[320px] min-h-[380px] md:w-[360px] md:min-h-[420px]"
            :style="{
              top: cardTopPx + 'px',
              left: cardLeftPx != null ? cardLeftPx + 'px' : '50%',
              transform: phase3Progress > 0
                ? `translateX(-50%) rotateY(${totalFlipProgress * 360}deg) rotate(${phase3Progress * -8}deg)`
                : `translateX(-50%) rotateY(${totalFlipProgress * 360}deg) scale(${1 - flipProgress * 0.05})`,
              transformOrigin: '100% 100%',
              transformStyle: 'preserve-3d',
              perspective: '1000px'
            }"
          >
            <!-- Front face: portrait; overflow-visible so Hi button can sit half outside corner -->
            <div
              class="absolute inset-0 overflow-visible rounded-2xl bg-white shadow-xl"
              style="backface-visibility: hidden; transform-style: preserve-3d; transform: rotateY(0deg) translateZ(1px);"
            >
              <div class="absolute inset-0 z-0 overflow-hidden rounded-2xl">
                <img
                  src="/img/shane-bell.jpg"
                  :alt="name"
                  class="h-full w-full rounded-2xl object-cover object-top"
                />
              </div>
              <!-- Hi button: center on bottom-right corner (half in, half out) -->
              <button
                @click="$emit('scroll-to', 'contact')"
                class="hero-cta-button hero-cta-button-position absolute right-0 bottom-0 z-50 flex h-28 w-28 items-center justify-center rounded-full bg-[#906bfd] text-white font-medium text-base uppercase transition-transform duration-300 hover:bg-[#947bf8]"
              >
                <Transition name="hi-wave" mode="out-in">
                  <span v-if="!showWave" key="hi" class="inline-block text-2xl font-semibold md:text-3xl">{{ ctaLabel }}</span>
                  <span v-else key="wave" class="hero-wave-hand inline-block text-3xl leading-none md:text-4xl" aria-hidden="true">👋</span>
                </Transition>
              </button>
            </div>

            <!-- Back face: initials only (visible when flipped; card has moved to section below) -->
            <div
              class="absolute inset-0 flex items-center justify-center rounded-2xl border border-slate-200 bg-white shadow-xl"
              style="backface-visibility: hidden; transform-style: preserve-3d; transform: rotateY(180deg) translateZ(1px);"
            >
              <div
                class="flex h-28 w-28 items-center justify-center rounded-2xl bg-slate-100 shadow-inner md:h-32 md:w-32"
                style="transform: rotate(-8deg);"
              >
                <span class="text-3xl font-bold uppercase tracking-tighter text-slate-700 md:text-4xl">{{ initials }}</span>
              </div>
            </div>
          </div>
        </Teleport>

        <h1 class="order-3 text-center text-4xl font-bold uppercase tracking-tight text-slate-900 lg:flex-1 lg:text-right lg:text-5xl xl:text-6xl">
          {{ headlineRight }}
        </h1>
      </div>

      <!-- Subheading -->
      <p class="mt-8 max-w-2xl text-center text-base text-slate-600 md:text-lg">
        {{ subheading }}
      </p>

    </div>
  </section>
</template>

<style scoped>
/* Hi button: center on bottom-right corner (half over image, half outside) */
.hero-cta-button-position {
  transform: translate(50%, 50%);
}
.hero-cta-button-position:hover {
  transform: translate(50%, 50%) scale(1.1);
}

/* 3D floating effect: button sits above the portrait with depth */
.hero-cta-button {
  box-shadow:
    0 4px 6px -1px rgba(81, 47, 135, 0.25),
    0 10px 20px -5px rgba(81, 47, 135, 0.2),
    0 20px 40px -10px rgba(0, 0, 0, 0.2),
    0 0 0 1px rgba(255, 255, 255, 0.5) inset;
}
.hero-cta-button:hover {
  box-shadow:
    0 8px 12px -2px rgba(100, 64, 162, 0.35),
    0 16px 32px -8px rgba(100, 64, 162, 0.4),
    0 24px 48px -12px rgba(0, 0, 0, 0.25),
    0 0 0 1px rgba(255, 255, 255, 0.6) inset;
}

/* Hi ↔ wave: slide out / slide in */
.hi-wave-enter-active,
.hi-wave-leave-active {
  transition: opacity 0.35s ease, transform 0.35s ease;
}
.hi-wave-leave-from {
  opacity: 1;
  transform: translateX(0);
}
.hi-wave-leave-to {
  opacity: 0;
  transform: translateX(-80%);
}
.hi-wave-enter-from {
  opacity: 0;
  transform: translateX(80%);
}
.hi-wave-enter-to {
  opacity: 1;
  transform: translateX(0);
}

/* Animated waving hand: rotate back and forth */
.hero-wave-hand {
  display: inline-block;
  animation: wave-hand 1s ease-in-out infinite;
  transform-origin: 70% 70%;
}

@keyframes wave-hand {
  0%, 100% {
    transform: rotate(0deg);
  }
  30% {
    transform: rotate(14deg);
  }
  70% {
    transform: rotate(-8deg);
  }
}
</style>