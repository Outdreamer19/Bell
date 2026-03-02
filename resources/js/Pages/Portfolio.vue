<script setup>
import { Head } from "@inertiajs/vue3";
import { ref, onMounted } from 'vue';
import HeaderNav from '@/Components/Portfolio/HeaderNav.vue';
import HeroSection from '@/Components/Portfolio/HeroSection.vue';
import WhoWeAreSection from '@/Components/Portfolio/WhoWeAreSection.vue';
import ServicesGrid from '@/Components/Portfolio/ServicesGrid.vue';
import BenefitsSection from '@/Components/Portfolio/BenefitsSection.vue';
import TestimonialsSection from '@/Components/Portfolio/TestimonialsSection.vue';
import ContactSection from '@/Components/Portfolio/ContactSection.vue';
import FAQSection from '@/Components/Portfolio/FAQSection.vue';
import CTASection from '@/Components/Portfolio/CTASection.vue';
import Footer from '@/Components/Portfolio/Footer.vue';
import ProjectsSection from '@/Components/Portfolio/ProjectsSection.vue';
import AboutMeSection from '@/Components/Portfolio/AboutMeSection.vue';
import FeaturedProjectsSection from '@/Components/Portfolio/FeaturedProjectsSection.vue';

// Portfolio data
const portfolioData = {
  hero: {
    name: "Shane Bell",
    headlineLeft: "FULL STACK",
    headlineRight: "DEVELOPER",
    subheading: "I'm a full-stack developer and entrepreneur building web applications and digital platforms that transform businesses. From Invoicefeed to Hardball Caribbean Smokehouse, I bring ideas to life with cutting-edge technology.",
    ctaLabel: "Hi"
  },
  whatICanDo: {
    title: "What I Can Do For You",
    intro: "As a full-stack developer, I craft digital experiences that connect with users and drive real business results. From strategy to launch, I deliver solutions that scale."
  },
  whoWeAre: {
    title: "About Shane Bell",
    description: "I'm a passionate full-stack developer and entrepreneur with a proven track record of building successful digital products. With expertise in Laravel, Vue.js, and modern web technologies, I've helped businesses scale from startup to success. My journey includes creating Invoicefeed, a comprehensive invoicing platform, and developing digital solutions for Hardball Caribbean Smokehouse, among other innovative projects."
  },
  aboutMe: {
    title: "About Me",
    intro: "Hi, I'm Shane — a full-stack developer and entrepreneur passionate about crafting meaningful and impactful digital experiences.",
    stats: [
      { value: "12", label: "Years of Experience" },
      { value: "270", label: "Completed Projects" },
      { value: "50+", label: "Clients Worldwide" }
    ],
    phone: "+1 (555) 123-4567",
    email: "hello@shanebell.com",
    storyButtonLabel: "My Story",
    imageSrc: "/img/shane-bell.jpg",
    imageAlt: "Shane Bell"
  },
  featuredProjects: {
    title: "Featured Projects",
    intro: "These selected projects reflect my passion for blending strategy with creativity — solving real problems through thoughtful design and impactful storytelling.",
    browseLabel: "Browse All Projects"
  },
  services: [
    {
      title: "Web Application Development",
      description: "Full-stack web applications built with Laravel, Vue.js, and modern technologies for businesses of all sizes.",
      icon: "🌐"
    },
    {
      title: "E-commerce Solutions",
      description: "Custom e-commerce platforms and integrations that drive sales and enhance customer experience.",
      icon: "🛒"
    },
    {
      title: "Business Process Automation",
      description: "Streamlining operations with custom software solutions like Invoicefeed for invoicing and business management.",
      icon: "⚙️"
    },
    {
      title: "API Development & Integration",
      description: "RESTful APIs and third-party integrations that connect your business systems seamlessly.",
      icon: "🔌"
    }
  ],
  projects: [
    {
      title: "Invoicefeed",
      category: "Web Application",
      description: "A comprehensive invoicing and business management platform that streamlines billing processes, tracks payments, and provides valuable business insights through analytics and reporting features.",
      technologies: ["Laravel", "Vue.js", "MySQL", "AWS"],
      image: "📊",
      coverImage: "https://images.unsplash.com/photo-1712002641088-9d76f9080889?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      features: ["Automated invoicing", "Payment tracking", "Business analytics", "Multi-user support"],
      link: "#"
    },
    {
      title: "Hardball Caribbean Smokehouse",
      category: "E-commerce",
      description: "Digital presence and e-commerce platform for a premium Caribbean smokehouse, creating a seamless online ordering system and customer experience that expanded their business reach.",
      technologies: ["Laravel", "Vue.js", "Stripe", "Responsive Design"],
      image: "🍖",
      coverImage: "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?q=80&w=1674&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      features: ["Online ordering", "Payment processing", "Inventory management", "Customer portal"],
      link: "#"
    },
    {
      title: "Blendable AI",
      category: "Custom Software",
      description: "Custom software solutions that streamline operations and improve efficiency for various businesses across different industries.",
      technologies: ["Laravel", "Vue.js", "API Integration", "Cloud Services"],
      image: "⚙️",
      coverImage: "https://images.unsplash.com/photo-1674027444485-cec3da58eef4?q=80&w=2232&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
      features: ["Workflow automation", "Data integration", "Real-time reporting", "Custom dashboards"],
      link: "#"
    }
  ],
  benefits: [
    {
      title: "Proven Track Record",
      description: "Successfully delivered projects like Invoicefeed and Hardball Caribbean Smokehouse with measurable business impact."
    },
    {
      title: "Scalable Architecture",
      description: "Built applications that grow with your business, handling increased traffic and feature requirements."
    },
    {
      title: "Modern Technology Stack",
      description: "Using cutting-edge frameworks and tools for robust, maintainable, and future-proof solutions."
    },
    {
      title: "Business-Focused Development",
      description: "Understanding that technology serves business goals, not the other way around."
    }
  ],
  testimonials: [
    {
      quote: "Shane delivered an exceptional invoicing platform that revolutionized our business operations. Invoicefeed has streamlined our entire billing process and improved our cash flow significantly.",
      author: "Michael Rodriguez",
      role: "CEO, TechFlow Solutions",
      avatar: "👨‍💼"
    },
    {
      quote: "Working with Shane on our digital transformation was a game-changer. His technical expertise and business acumen helped us create a robust e-commerce platform that exceeded our expectations.",
      author: "Sarah Chen",
      role: "Founder, Digital Ventures",
      avatar: "👩‍💻"
    },
    {
      quote: "Shane's ability to understand complex business requirements and translate them into elegant technical solutions is outstanding. He's not just a developer, he's a true business partner.",
      author: "David Thompson",
      role: "CTO, Innovation Labs",
      avatar: "👨‍🔬"
    }
  ],
  faqs: [
    {
      question: "What technologies do you specialize in?",
      answer: "I specialize in Laravel, Vue.js, JavaScript, PHP, MySQL, and modern web technologies. I also have extensive experience with React, Node.js, AWS, and various cloud platforms for scalable deployments."
    },
    {
      question: "Can you tell me more about Invoicefeed?",
      answer: "Invoicefeed is a comprehensive invoicing and business management platform I developed. It streamlines billing processes, tracks payments, and provides valuable business insights through analytics and reporting features."
    },
    {
      question: "What was your role with Hardball Caribbean Smokehouse?",
      answer: "I developed the digital presence and e-commerce platform for Hardball Caribbean Smokehouse, creating a seamless online ordering system and customer experience that helped expand their business reach."
    },
    {
      question: "How long does a typical project take?",
      answer: "Project timelines vary based on complexity. A simple website might take 2-4 weeks, while a complex web application like Invoicefeed could take 2-6 months. I provide detailed timelines during our initial consultation."
    },
    {
      question: "Do you provide ongoing support and maintenance?",
      answer: "Yes, I offer comprehensive support packages including bug fixes, updates, feature additions, and performance optimization. I believe in building long-term partnerships with my clients."
    },
    {
      question: "What's your development process?",
      answer: "I follow an agile approach with regular communication, milestone reviews, and iterative development. You'll have full visibility into progress and can provide feedback throughout the entire process."
    }
  ]
};

const cardLandingZoneRef = ref(null);
const aboutMeSectionRef = ref(null);
const aboutMeLandingRef = ref(null);
const fixedCardVisible = ref(true); // from HeroSection; when false, card has landed in About Me, show static there

// Smooth scrolling for navigation
const scrollToSection = (sectionId) => {
  const element = document.getElementById(sectionId);
  if (element) {
    element.scrollIntoView({ behavior: 'smooth' });
  }
};

// Handle form submission
const handleContactSubmit = (formData) => {
  // Handle contact form submission
  console.log('Contact form submitted:', formData);
  // You can integrate with your backend API here
};

onMounted(() => {
  // Add smooth scrolling to the page
  document.documentElement.style.scrollBehavior = 'smooth';
});
</script>

<template>
  <Head title="Shane Bell - Full Stack Developer & Entrepreneur Portfolio" />
  
  <div class="min-h-screen bg-slate-50 text-slate-900">
    <!-- Header Navigation -->
    <HeaderNav @scroll-to="scrollToSection" />
    
    <!-- Main Content -->
    <main>
      <!-- Hero + What I Can Do: one white block so flip transitions into next section -->
      <div class="bg-white">
        <!-- Hero (scroll-driven flip); section below starts when flip completes -->
        <section id="hero" class="relative overflow-hidden">
        <HeroSection 
          :name="portfolioData.hero.name"
          :headline-left="portfolioData.hero.headlineLeft"
          :headline-right="portfolioData.hero.headlineRight"
          initials="SB"
          :landing-zone-ref="cardLandingZoneRef"
          :about-me-section-ref="aboutMeSectionRef"
          :about-me-landing-ref="aboutMeLandingRef"
          @scroll-to="scrollToSection"
          @update:fixed-card-visible="fixedCardVisible = $event"
        />
        </section>

        <!-- What I Can Do For You – card animates into center column; no gap from hero -->
        <section id="services" data-testid="services-section" class="pt-0 pr-20 pb-24">
          <ServicesGrid 
            :services="portfolioData.services"
            :title="portfolioData.whatICanDo.title"
            :intro="portfolioData.whatICanDo.intro"
            :landing-zone-ref="cardLandingZoneRef"
          />
        </section>

        <!-- About Me: same card lands here after Hero → Services → 360° flip + tilt -->
        <section id="about-me" ref="aboutMeSectionRef" class="pt-0">
          <AboutMeSection
            :title="portfolioData.aboutMe.title"
            :intro="portfolioData.aboutMe.intro"
            :stats="portfolioData.aboutMe.stats"
            :phone="portfolioData.aboutMe.phone"
            :email="portfolioData.aboutMe.email"
            :story-button-label="portfolioData.aboutMe.storyButtonLabel"
            :image-src="portfolioData.aboutMe.imageSrc"
            :image-alt="portfolioData.aboutMe.imageAlt"
            :landing-zone-ref="aboutMeLandingRef"
            :fixed-card-visible="fixedCardVisible"
            @scroll-to="scrollToSection"
          />
        </section>

        <!-- Featured Projects: scroll-driven editorial, sticky image column (Portavia-style). No overflow/transform on ancestors so sticky works. -->
        <FeaturedProjectsSection
          :title="portfolioData.featuredProjects.title"
          :intro="portfolioData.featuredProjects.intro"
          :projects="portfolioData.projects"
          :browse-label="portfolioData.featuredProjects.browseLabel"
          @scroll-to="scrollToSection"
        />
      </div>

      <!-- Who We Are Section -->
      <section id="about" class="bg-slate-50 py-24">
        <WhoWeAreSection 
          :title="portfolioData.whoWeAre.title"
          :description="portfolioData.whoWeAre.description"
        />
      </section>

      <!-- Projects Section -->
      <section id="projects" class="py-5">
        <ProjectsSection :projects="portfolioData.projects" />
      </section>

      <!-- Benefits Section -->
      <section id="benefits" class="py-24">
        <BenefitsSection :benefits="portfolioData.benefits" />
      </section>

      <!-- Testimonials Section -->
      <section id="testimonials" class="py-24">
        <TestimonialsSection :testimonials="portfolioData.testimonials" />
      </section>

      <!-- Contact Section -->
      <section id="contact" class="py-24">
        <ContactSection @submit="handleContactSubmit" />
      </section>

      <!-- FAQ Section -->
      <section id="faq" class="py-24">
        <FAQSection :faqs="portfolioData.faqs" />
      </section>

      <!-- CTA Section -->
      <section class="py-24">
        <CTASection @scroll-to="scrollToSection" />
      </section>
    </main>

    <!-- Footer -->
    <Footer @scroll-to="scrollToSection" />
  </div>
</template>

<style scoped>
/* Custom scrollbar for webkit browsers */
::-webkit-scrollbar {
  width: 8px;
}

::-webkit-scrollbar-track {
  background: #f1f5f9;
}

::-webkit-scrollbar-thumb {
  background: #512FEB;
  border-radius: 4px;
}

::-webkit-scrollbar-thumb:hover {
  background: #6440F2;
}

/* Smooth scrolling for the entire page */
html {
  scroll-behavior: smooth;
}
</style>
