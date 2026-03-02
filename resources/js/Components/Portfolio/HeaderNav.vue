<script setup>
import { ref, onMounted, onUnmounted } from 'vue';

const emit = defineEmits(['scroll-to']);

const isScrolled = ref(false);
const isMobileMenuOpen = ref(false);

const navItems = [
	{ name: 'About', id: 'about' },
	{ name: 'Services', id: 'services' },
	{ name: 'Projects', id: 'projects' },
	{ name: 'Benefits', id: 'benefits' }
];

const handleScroll = () => {
	isScrolled.value = window.scrollY > 50;
};

const scrollToSection = (sectionId) => {
	emit('scroll-to', sectionId);
	isMobileMenuOpen.value = false;
};

const toggleMobileMenu = () => {
	isMobileMenuOpen.value = !isMobileMenuOpen.value;
};

onMounted(() => {
	window.addEventListener('scroll', handleScroll);
});

onUnmounted(() => {
	window.removeEventListener('scroll', handleScroll);
});
</script>

<template>
	<header
		class="fixed bottom-0 left-1/2 z-50 -translate-x-1/2 transition-all duration-300"
		:class="[
			isScrolled
				? 'w-1/2 bg-white/80 backdrop-blur-md rounded-lg border border-slate-200 shadow-sm mb-[28px]'
				: 'w-5/6 bg-white/95 backdrop-blur-sm rounded-lg border border-slate-200 p-2 mb-[40px]'
		]"
	>
		<div class="mx-auto px-2 flex flex-col-reverse">
			<div class="flex items-center justify-between py-1 md:py-0">
				<!-- Logo + name (name hides when scrolled) -->
				<button @click="scrollToSection('hero')" class="flex items-center space-x-2">
					<div class="w-8 h-8 bg-[#512FEB] rounded-lg flex items-center justify-center flex-shrink-0">
						<span class="text-white font-bold text-lg">SB</span>
					</div>
					<span
						class="text-slate-900 font-semibold text-xl transition-all duration-300 overflow-hidden whitespace-nowrap"
						:class="isScrolled ? 'opacity-0 w-0' : 'opacity-100'"
					>
						Shane Bell
					</span>
				</button>

				<!-- Desktop Navigation -->
				<nav class="hidden md:flex items-center space-x-8">
					<button
						v-for="item in navItems"
						:key="item.id"
						@click="scrollToSection(item.id)"
						class="text-slate-600 hover:text-slate-900 transition-colors duration-200 cursor-pointer font-medium"
					>
						{{ item.name }}
					</button>
				</nav>

				<!-- CTA Button -->
				<div class="hidden md:flex items-center space-x-4">
					<button
						@click="scrollToSection('contact')"
						class="bg-[#512FEB] hover:bg-[#6440F2] text-white rounded-lg px-5 py-2 flex items-center space-x-2 transition-all duration-200 font-medium"
					>
						<span>Get In Touch</span>
						<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path>
						</svg>
					</button>
				</div>

				<!-- Mobile Menu Button -->
				<button @click="toggleMobileMenu" class="md:hidden text-slate-700 p-2">
					<svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
						<path v-if="!isMobileMenuOpen" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path>
						<path v-else stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
					</svg>
				</button>
			</div>

			<!-- Mobile Menu (opens upward when nav is at bottom) -->
			<div v-if="isMobileMenuOpen" class="md:hidden border-b border-slate-200 bg-white/98 backdrop-blur-md rounded-t-lg">
				<nav class="py-4 space-y-2">
					<button
						v-for="item in navItems"
						:key="item.id"
						@click="scrollToSection(item.id)"
						class="block px-4 py-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors duration-200 cursor-pointer w-full text-left"
					>
						{{ item.name }}
					</button>
					<button
						@click="scrollToSection('contact')"
						class="w-full mt-4 bg-[#512FEB] hover:bg-[#6440F2] text-white rounded-lg px-4 py-2 flex items-center justify-center space-x-2 transition-all duration-200 font-medium"
					>
						<span>Get In Touch</span>
						<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 8l4 4m0 0l-4 4m4-4H3"></path>
						</svg>
					</button>
				</nav>
			</div>
		</div>
	</header>
</template>
