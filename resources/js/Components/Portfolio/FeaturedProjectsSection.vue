<script setup>
import { ref, onMounted, onUnmounted, computed, nextTick } from 'vue';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';
import StackedCardContent from './StackedCardContent.vue';

gsap.registerPlugin(ScrollTrigger);

const props = defineProps({
  title: {
    type: String,
    default: 'Featured Projects'
  },
  intro: {
    type: String,
    default: "These selected projects reflect my passion for blending strategy with creativity — solving real problems through thoughtful design and impactful storytelling."
  },
  projects: {
    type: Array,
    required: true
  },
  browseLabel: {
    type: String,
    default: 'Browse All Projects'
  }
});

const emit = defineEmits(['scroll-to']);

const sectionRef = ref(null);
const cardsRef = ref([]);
const isMobile = ref(false);
const prefersReducedMotion = ref(false);

const useStickyStack = computed(() => !isMobile.value && !prefersReducedMotion.value);

function setCardRef(el, index) {
  if (el) cardsRef.value[index] = el;
}

function checkReducedMotion() {
  prefersReducedMotion.value = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

let ctx;

onMounted(async () => {
  isMobile.value = window.innerWidth < 1024;
  checkReducedMotion();
  window.matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change', checkReducedMotion);
  window.addEventListener('resize', () => {
    isMobile.value = window.innerWidth < 1024;
  });

  if (!useStickyStack.value) return;

  await nextTick();

  ctx = gsap.context(() => {
    const cards = cardsRef.value.filter(Boolean);
    const total = cards.length;
    if (total === 0) return;

    // INITIAL STATE: all cards hidden below; only card 1 visible
    gsap.set(cards, {
      yPercent: 100,
      scale: 1,
      opacity: 0
    });
    gsap.set(cards[0], {
      yPercent: 0,
      opacity: 1
    });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.value,
        start: 'top top',
        end: () => '+=' + window.innerHeight * (total - 1),
        scrub: true,
        pin: true,
        pinSpacing: true,
        anticipatePin: 1
      }
    });

    cards.forEach((card, i) => {
      if (i === 0) return;

      // Previous card compresses
      tl.to(
        cards[i - 1],
        {
          scale: 0.9,
          opacity: 0.7,
          duration: 1
        },
        i
      );

      // New card slides up
      tl.to(
        card,
        {
          yPercent: 0,
          opacity: 1,
          duration: 1
        },
        i
      );
    });
  }, sectionRef);
});

onUnmounted(() => {
  if (ctx) ctx.revert();
  window.matchMedia('(prefers-reduced-motion: reduce)').removeEventListener('change', checkReducedMotion);
});
</script>

<template>
  <section
    ref="sectionRef"
    id="featured-projects"
    class="relative bg-slate-50/80 overflow-visible"
  >
    <!-- Header (normal height) -->
    <div class="mx-auto max-w-6xl px-6 py-16 lg:px-10 lg:py-10">
      <h2 class="text-3xl font-bold tracking-tight text-slate-900 md:text-4xl lg:text-5xl">
        {{ title }}
      </h2>
      <p class="mt-4 max-w-2xl text-lg leading-relaxed text-slate-600">
        {{ intro }}
      </p>
    </div>

    <!-- GSAP + ScrollTrigger stack: desktop, no reduced-motion. No manual height — ScrollTrigger handles pin spacing. -->
    <template v-if="useStickyStack">
      <div
        data-testid="featured-projects-scroll-container"
        class="relative mx-auto max-w-6xl px-6 lg:px-10 overflow-visible"
      >
        <!-- Cards sit in viewport: items-start + pt-[Xvh] = distance from top. Decrease pt to move cards up, increase to move down. -->
        <div class="flex h-screen items-start pt-[0vh]">
          <div class="relative w-full h-[80vh]">
            <div
              v-for="(project, index) in projects"
              :key="index"
              :ref="el => setCardRef(el, index)"
              :data-testid="`featured-card-sticky-${index}`"
              class="absolute inset-0 overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-xl will-change-transform"
              :style="{ zIndex: index + 1 }"
            >
              <StackedCardContent
                layout="stack"
                :title="project.title"
                :description="project.description"
                :category="project.category || (project.technologies && project.technologies[0])"
                :color="project.color"
                :cover-image="project.coverImage"
                :image="project.image"
                :features="project.features || []"
                :icon="typeof project.image === 'string' && project.image.length <= 2 ? project.image : ''"
              />
            </div>
          </div>
        </div>
      </div>
      <div class="mx-auto max-w-6xl px-6 pb-20 pt-16 lg:px-10">
        <div class="flex justify-center">
          <button
            type="button"
            class="rounded-full border-2 border-slate-900 bg-transparent px-6 py-3 font-medium tracking-wide text-slate-900 transition-colors hover:bg-slate-900 hover:text-white"
            @click="$emit('scroll-to', 'projects')"
          >
            {{ browseLabel }}
          </button>
        </div>
      </div>
    </template>

    <!-- Simple list: mobile or prefers-reduced-motion -->
    <template v-else>
      <div class="mx-auto max-w-6xl space-y-6 px-6 pb-20 lg:px-10">
        <div
          v-for="(project, index) in projects"
          :key="'list-' + index"
          class="overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-[0_4px_24px_rgba(0,0,0,0.06)]"
        >
          <StackedCardContent
            layout="stack"
            :title="project.title"
            :description="project.description"
            :category="project.category || (project.technologies && project.technologies[0])"
            :color="project.color"
            :cover-image="project.coverImage"
            :image="project.image"
            :features="project.features || []"
            :icon="typeof project.image === 'string' && project.image.length <= 2 ? project.image : ''"
          />
        </div>
        <div class="flex justify-center pt-4">
          <button
            type="button"
            class="rounded-full border-2 border-slate-900 px-6 py-3 font-medium tracking-wide text-slate-900 hover:bg-slate-900 hover:text-white"
            @click="$emit('scroll-to', 'projects')"
          >
            {{ browseLabel }}
          </button>
        </div>
      </div>
    </template>
  </section>
</template>
