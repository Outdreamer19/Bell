Project Overview
Radison is a dark, modern AI‑automation agency template built on the Framer platform. According to the site’s description, it targets agencies wishing to “elevate their online presence fast” with a sleek, responsive design and high‑conversion potential
radison.framer.website
. The overall goal is to present an AI‑focused agency as a trustworthy and innovative partner through minimalism, generous typography and bold call‑to‑action buttons.

Design Analysis
Visual style
Dark modern theme – Almost every section sits on a deep charcoal (#0D0D0D) or pure black backdrop with occasional purple/blue radial gradients. Bright white and semi‑opaque white text contrasts with the dark surfaces, giving the site a high‑tech, premium feel.

Neon/purple accents – The primary accent colour is a vibrant purple (#512FEB). It appears on buttons, small badges, link hovers and gradients. Slightly lighter tints of the same hue are used for subtle glows and transitions.

Minimalism and clarity – Content is organised with plenty of whitespace and clear hierarchy. Cards and panels have rounded corners and gentle shadows, while icons and illustrations are line‑based to keep the interface light.

Agency/tech aesthetic – Radison’s imagery (device mock‑ups, chat windows and dashboards) reinforces AI automation. Gradient swirls and small particles in the background suggest depth and innovation.

Layout structure (top → bottom)
Sticky header / navigation bar – Contains the logo, section links (Process, Services, Benefits, Plans, Contact) and a right‑aligned call‑to‑action button (“Get in touch”). The header stays fixed at the top when scrolling.

Hero section – Full‑width area with a small badge (“Radison – AI Automation Partner”), a large headline about transforming workflows with AI, a short sub‑heading and two primary buttons (“Our Services” and “See Plans”).

Who we are section – A centred heading and sentence about helping founders automate day‑to‑day operations, introducing Radison’s mission.

Process section – Title (“Your path to excellence”) with a subtitle. A three‑column grid of cards: “Discovery & Analysis,” “Development & Test” and “Launch & Maintain.” Each card shows a subtle device illustration and a short description.

Services section – A grid of service cards such as Business Chatbot, Content Creation, Lead Generation, Data Insights and AI Consulting. Each card combines a mock‑up image or icon with a title and explanation.

Benefits section – Headline (“Maximize efficiency and impact”) and supporting text, likely followed by a list of benefits or pillars (not fully visible in our scroll but typically arranged in two or three columns).

Plans section – Pricing area with toggle for annual/monthly. Three plan cards (Basic, Advanced and Custom) show price, feature list with check icons and a call‑to‑action button (“Go with this plan”).

Testimonials section – Heading (“Trusted by satisfied clients”), followed by horizontally scrollable testimonial cards. Each card features a user quote, small avatar and name/role.

Contact section – Split into a contact form (name, email, message fields and a large purple submit button) and contact details (email, phone number and address with icons). A short paragraph invites visitors to ask questions.

FAQ section – Accordion list of frequently asked questions. Items collapse/expand with arrow indicators. Each question sits inside a pill‑shaped dark container.

Call‑to‑action (CTA) section – A motivational heading (“Let’s talk about your next big move”), sub‑text and a button (“Schedule a quick call”). This area uses a soft purple spotlight in the background.

Footer – Contains the logo and tagline, social media icons, quick links (Process, Services, Benefits, Plans, Contact) and page links (Home, Coming soon, 404). A bottom bar credits the template creator and offers a “Use template for free” button.

Navigation behaviour
The header bar is sticky: it remains at the top of the viewport as the user scrolls. When sections become active, the corresponding navigation link is highlighted via a subtle under‑line or colour change, implying a scroll‑spy implementation.

On large screens the navigation links are displayed inline; on smaller devices a compact floating bar appears (observed in the page’s source with breakpoint classes). The CTA button includes an arrow icon to emphasise direction.

Background patterns and textures
Radial gradients – Purple/blue radial gradients fade into the dark background behind key sections (hero, CTA, footer). They add depth without overpowering the content.

Blurred blobs – Some cards or headings sit atop blurred purple circles or glows, creating a sense of motion.

Soft noise/particles – Tiny specks are sprinkled within the hero background to evoke a starry, futuristic atmosphere.

Animations and interactivity
Scroll animations – Section titles, cards and text blocks fade up or slide into view as the user scrolls. This is likely handled via CSS transitions or a library such as Framer Motion.

Hover states – Buttons change to a brighter purple on hover; cards slightly elevate or increase opacity to signal interactivity.

Toggle and sliders – The plans section features an annual/monthly toggle; testimonials may use a carousel for horizontal scrolling. The FAQ uses an accordion to reveal answers.

Floating buttons – A persistent button labelled “Use For Free” stays at the bottom right of the viewport, encouraging template adoption.

Color Palette
Usage / role	Sample colour (HEX)	Notes
Primary accent	#512FEB	Vibrant purple used for buttons, badges and highlights. Derived from the CSS token rgb(81, 47, 235)
radison.framer.website
.
Primary tint	rgba(81,47,235,0.7)	Semi‑transparent version of the primary colour for gradients and glows
radison.framer.website
.
Background (body)	#0D0D0D	Deep charcoal base for most sections
radison.framer.website
.
Panel background	#313131	Mid‑dark grey used behind cards and form fields
radison.framer.website
.
Surface overlay	rgba(255,255,255,0.06)	Slight white overlay for panel backgrounds
radison.framer.website
.
Highlight tint	rgba(255,255,255,0.15)	Light strokes or separators on dark backgrounds
radison.framer.website
.
Heading text	#FFFFFF	Pure white for main headings
radison.framer.website
.
Body text	rgba(255,255,255,0.7)	70 % white for paragraphs and secondary text
radison.framer.website
.
Subtle text/labels	rgba(255,255,255,0.8)	Slightly brighter for small badges
radison.framer.website
.
Border lines	rgba(255,255,255,0.1)	Thin separators, card outlines
radison.framer.website
.
Error/alert	#E4545D (approx.)	Not observed directly, but use a soft red for form validation.
Success/accent	#3ECF8E (approx.)	Optional green accent for confirmation messages.

Note: some colours such as red/green are suggestions for state feedback. The core palette revolves around dark neutrals and purple accents.

Typography
Primary font – Outfit (variable weights). The stylesheet includes multiple font faces for weights 300 (light), 400 (regular), 500 (medium) and 700 (bold)
radison.framer.website
. It is used for headings, sub‑headings and body text.

Secondary font – Inter weight 400 is loaded for smaller UI elements and form labels
radison.framer.website
.

Type scale (approximate)
Element	Font family	Weight	Size (px)	Line height	Style clues
Hero headline	Outfit	700	64–72	1.1	Extra‑large, centred, crisp.
Hero sub‑heading	Outfit	400	20–24	1.4	Light paragraph weight.
Section titles	Outfit	600	36–48	1.2	Strong contrast with body.
Section subtitles / badges	Inter / Outfit	500	14–16	1.4	All‑caps or small caps.
Body text	Outfit	300	16–18	1.6	Slight tracking, high legibility.
Button labels	Outfit	500	16	1.4	Uppercase or Title case.
Form inputs	Inter	400	14–16	1.4	Neutral and unobtrusive.
Footer / caption	Inter	400	12–14	1.4	Very small and subtle.

Line heights are generous to improve readability. Section headings often use letter‑spacing of 1–2px and a slight tint or gradient overlay. Badges and buttons incorporate arrow icons with consistent baseline alignment.

Imagery & Dimensions
Hero background – No photo; instead, a dark canvas with soft purple gradients and small particles. This keeps the focus on the text while conveying a futuristic vibe.

Process cards – Each card includes a simple line‑drawing or dashboard mock‑up inside a rounded rectangle roughly 300×200 px. Cards are spaced evenly in a responsive grid. An overlay darkens the illustration to ensure the white text remains readable.

Service cards – Larger cards (~360×280 px) show interface mock‑ups related to chatbots, content generators and lead‑generation tools. Images fill the card’s top section with a 16:9 aspect ratio and are cropped with 16px radius corners. The bottom section contains the title and description.

Benefits graphics – Each benefit may be accompanied by a small icon or simple illustration (e.g., check mark, lightning bolt). Icons are about 24 px square and use the primary purple colour.

Plan cards – Three pricing cards sized around 280–320 px wide and 400 px tall. Each card uses a dark gradient background with a slight purple tint and includes a price, a list of 4–6 features (with small check icons) and a button. The central card is highlighted with a stronger glow.

Testimonial portraits – Circular or rounded square avatars around 40–48 px. Photos are real human portraits and sit beside or above quotes within gradient‑tinted cards.

Contact icons – Simple outline icons for email, phone and location (approx. 24 px). They sit to the left of the text in the contact details column.

Social icons – In the footer there are icons for LinkedIn, X/Twitter, Instagram, Facebook and a generic link icon. They appear inside small circular containers.

Most images use subtle overlays or blurred backgrounds to blend seamlessly with the dark theme. Ensure all images are optimised (compressed and lazy‑loaded) to maintain performance.

UI Components Breakdown
Below is a high‑level component guide. Each component can be built as a Vue component and styled with Tailwind CSS. Use max-w-screen-xl mx-auto px-6 containers to centre content and py-* utilities to control vertical spacing. Cards should have rounded-xl, bg-gray-900 or bg-[#313131], and shadow-lg classes, with hover:bg-opacity-90 for interactive feedback.

HeaderNav
Purpose – Provides consistent site navigation and a prominent call‑to‑action button.

Layout – Horizontal flex container with logo on the left and menu items on the right. Use fixed top-0 left-0 w-full with a slight backdrop blur or border. On mobile, collapse links into a hamburger menu or a compact bar.

Tailwind hints – flex items-center justify-between py-4 px-6 bg-transparent (desktop); backdrop-blur-md and border-b border-white/10 for subtle separation. text-white/70 hover:text-white for links. CTA button: bg-[#512FEB] hover:bg-[#6440F2] text-white rounded-lg px-5 py-2 flex items-center.

HeroSection
Purpose – Introduces the agency and encourages visitors to explore services or plans.

Behaviour – Content is centred both horizontally and vertically. Buttons link to internal anchors (#services, #plans).

Layout – Full‑height section with flex flex-col items-center justify-center text-center classes. A small badge uses inline-flex items-center space-x-2 px-4 py-1 rounded-full bg-white/10 text-white/80 text-sm. Headline: text-5xl md:text-7xl font-bold leading-tight text-white. Buttons: mt-8 space-x-4 flex with each button using rounded-lg px-6 py-3 and appropriate background colours (bg-[#512FEB] for primary, bg-white/10 for secondary).

WhoWeAreSection
Purpose – Summarises the company mission. Acts as a transition from hero to process.

Layout – Centred container with py-20 vertical spacing. Heading: text-3xl md:text-4xl font-semibold text-white. Paragraph: mt-4 max-w-2xl text-center text-white/70.

ProcessSection
Purpose – Describes the agency’s workflow in three steps.

Behaviour – Cards reveal with a fade‑in on scroll. Hovering a card increases its brightness slightly.

Layout – Section with py-24. Title: text-4xl font-semibold. Grid: grid grid-cols-1 md:grid-cols-3 gap-8 mt-12. Each card: relative rounded-2xl bg-[#1A1A1A] p-8 with a top image container using overflow-hidden rounded-xl and a description area below.

ServicesGrid
Purpose – Showcases the primary services offered by the agency.

Behaviour – Each service card can be clicked to learn more. Cards may scale up on hover.

Layout – Section with py-24. Title centred above a responsive grid: grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8. Card: rounded-2xl bg-gradient-to-b from-[#1C1C28] to-[#101015] p-6 flex flex-col with an image at the top, followed by a heading text-xl font-medium text-white, and description text-white/70 mt-2.

BenefitsSection
Purpose – Highlight key advantages of working with the agency.

Behaviour – Could include icons or simple cards that animate in when scrolled into view.

Layout – Section with a centred heading and subheading. Use a grid or flex layout to list benefits. Each benefit: flex items-start space-x-4 with an icon and text. Tailwind: text-white, text-white/70 for body, bg-[#1A1A1A] rounded-xl p-6 if cards are used.

PlansSection
Purpose – Present pricing options with clear differentiation between plans.

Behaviour – Toggle between annual/monthly pricing using state (Vue ref). Highlight the recommended plan with a stronger gradient or border.

Layout – Section with py-24. Use flex justify-center for toggle buttons. Grid: grid-cols-1 md:grid-cols-3 gap-8 mt-12. Card: relative rounded-2xl bg-gradient-to-br from-[#1C1C28] via-[#1A1439] to-[#0D0D23] p-8. Price: text-4xl font-bold text-white mt-4. Feature list: space-y-2 mt-6 with each row as flex items-center space-x-2 and a check icon in purple.

TestimonialsSection
Purpose – Provide social proof from previous clients.

Behaviour – The cards can scroll horizontally (slider) or wrap on smaller screens. Avatars and quotes fade in.

Layout – py-24. Title centred. Use a flex container with overflow‑x‑scroll or a carousel library (e.g., Swiper). Card: min-w-[280px] max-w-sm flex-shrink-0 rounded-2xl bg-gradient-to-br from-[#1A1A28] to-[#0E0E18] p-6. Include an avatar at the top, the quote in italics and the author details below.

ContactSection
Purpose – Let users reach out via form or direct contact details.

Behaviour – Form fields highlight on focus. The submit button uses the primary colour. Display validation messages on error.

Layout – Two‑column grid (grid-cols-1 md:grid-cols-2 gap-12). Left column contains text and contact items using flex items-start space-x-4 with icons. Right column: a form with flex flex-col space-y-4. Input fields use bg-[#1A1A1A] rounded-xl px-4 py-3 text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-[#512FEB]. Button: bg-[#512FEB] text-white px-6 py-3 rounded-xl hover:bg-[#6440F2].

FAQSection
Purpose – Answer common questions in a compact, accessible way.

Behaviour – Each FAQ item is an accordion. Clicking the question toggles the visibility of the answer. Use transition for smooth height changes.

Layout – Section with py-24. Use divide-y divide-white/10 or separate cards with bg-[#1A1A1A] rounded-xl p-6. Each question row uses flex justify-between items-center with a chevron icon rotating on open. Answer text has mt-4 text-white/70.

CTASection
Purpose – Encourage users to take the next step (book a call).

Layout – Centred content in a dark section with a subtle purple spotlight background. Heading: text-4xl md:text-5xl font-semibold. Button: mt-6 inline-flex items-center px-6 py-3 bg-[#512FEB] text-white rounded-xl with an arrow icon. Sub‑caption (“It’s free”) appears below in smaller type.

Footer
Purpose – Conclude the page with brand information, navigation links and social icons.

Layout – Dark band with py-12 px-6. Use a responsive grid: left column for logo and tagline; centre for social icons (flex space-x-4 with icons inside rounded buttons); right columns for quick links and page links (grid grid-cols-2 gap-4). At the bottom include a horizontal line and small text for copyright and template credits.

Responsive Layout Notes
Navigation – On screens wider than 810 px, the full navigation and CTA button are visible in the header. For widths below 810 px, the navigation collapses into a smaller bar (observed as .hidden-17830j1 and similar classes in the CSS)
radison.framer.website
. A hamburger menu or scrollable bar should appear; ensure the CTA remains accessible.

Grids – Process and services cards reduce from three columns on desktop to two on tablets (md:grid-cols-2) and one column on mobile (sm:grid-cols-1). Pricing cards likewise stack vertically on small screens.

Typography – Use responsive text sizes (e.g., text-5xl md:text-7xl for the hero) to ensure headings scale without overflowing. Line lengths should remain around 60–80 characters for readability.

Spacing – Reduce padding on smaller devices (py-24 becomes py-16 or py-12). Increase gap between stacked elements to avoid clutter.

CTA / Buttons – Buttons become full‑width on narrow screens (w-full), centred with appropriate margins. Icons scale down slightly (h-4 w-4).

Footer – The multi‑column layout collapses into a single column on mobile. Centre‑align the social icons and links.

Replication Guide for Cursor
This section outlines how to recreate the Radison template using Vue, Tailwind CSS and modern best practices.

Overall structure
html
Copy
<header>
  <!-- HeaderNav component -->
</header>
<main>
  <HeroSection />
  <WhoWeAreSection />
  <ProcessSection />
  <ServicesGrid />
  <BenefitsSection />
  <PlansSection />
  <TestimonialsSection />
  <ContactSection />
  <FAQSection />
  <CTASection />
</main>
<footer>
  <!-- Footer component -->
</footer>
Use id attributes on each section (id="process", id="services", etc.) so navigation links can anchor smoothly via scroll-behavior: smooth.

Maintain a consistent max‑width container (max-w-screen-xl mx-auto) and centralise content with px-6 padding. Section spacing can be controlled with py-24 (desktop) and py-16 (mobile).

Vue component breakdown
HeaderNav.vue – Contains the logo (SVG or imported image), navigation links bound to scroll IDs and a CTA button. Use a reactive state (e.g., useScroll) to highlight the active section. Provide a responsive hamburger menu using a v-if on window width.

HeroSection.vue – Implements the hero layout. Expose props for heading and CTA texts. Use v-scroll directive or intersection observer to trigger fade‑in animations. Buttons emit events or navigate using vue-router anchors.

WhoWeAreSection.vue – Simple component with static text. Accept slots to customise the description.

ProcessSection.vue – Accepts an array of steps (title, description, icon/image). Loop through the array to render cards. Apply transition-opacity classes for scroll effects.

ServicesGrid.vue – Accepts a list of services with images, titles and descriptions. Each card includes a v-hover directive to scale slightly when hovered (transform hover:scale-105 transition-transform duration-200).

BenefitsSection.vue – Render benefits as a grid. Could include a props.animate flag to control staggered animations via @enter events.

PlansSection.vue – Use a reactive boolean for isAnnual. Compute prices accordingly. Iterate through a plans array to generate cards. Use v-bind:class to highlight the recommended plan. Add a toggle component (two buttons with @click to switch state).

TestimonialsSection.vue – Accept an array of testimonials. Implement a carousel using a library like Swiper or Splide. Each slide is a TestimonialCard component displaying the quote, avatar and name.

ContactSection.vue – Contains a form using v-model for fields. Validate input and show error messages. Use fetch or an API call on submit. Show contact details via props or slots.

FAQSection.vue – Render FAQ items using an array of question–answer pairs. Each item uses a collapsible component where isOpen toggles on click. Transition height via Tailwind’s max-h-0 to max-h-screen with overflow-hidden and transition-all.

CTASection.vue – Display a final call‑to‑action. Accept props for heading, subtext and button label.

Footer.vue – Contains the logo, tagline, lists of section links and pages, and social icons. Use <router-link> or anchor tags. Loop through arrays to render navigation lists. Insert a bottom bar with copyright and template credit.

Key Tailwind classes
Layout and positioning: container mx-auto, max-w-screen-xl, flex, grid, gap-8, py-24, px-6.

Typography: text-white, text-white/70, font-light, font-medium, uppercase, tracking-wide.

Backgrounds: bg-[#0D0D0D] for page, bg-[#1A1A1A] or bg-[#313131] for cards, bg-[#512FEB] for primary buttons, bg-gradient-to-br for pricing cards.

Borders and radius: rounded-xl, rounded-2xl, border border-white/10, shadow-md shadow-[#512FEB]/20.

Transitions: transition, duration-200, ease-in-out, hover:bg-opacity-90, hover:scale-105.

Responsive: sm:, md:, lg: prefixes for columns, text sizes and padding adjustments.

Utility: backdrop-blur-md for the sticky header, scroll-smooth on the HTML element, overflow-x-auto for sliders.

Animation/interaction implementation
Use IntersectionObserver or Vue’s <Transition> and <transition-group> components to trigger fade‑in or slide‑up animations when elements enter the viewport.

Swiper.js can power the testimonial slider; import Swiper components and apply classes for dark styling.

The pricing toggle can be a simple boolean bound to the button state; animate the movement of an indicator with CSS translations.

For the FAQ accordion, toggle a height class or use the <details> and <summary> HTML elements with custom styling for better accessibility.

Assets & SEO Considerations
Image placeholders: Replace template mock‑ups with your own high‑quality screenshots or illustrations. For each image, supply meaningful alt attributes describing the content (“Business chatbot interface screenshot,” “Portrait of Dean Watson – managing director,” etc.). Use SVG icons (Heroicons/Font Awesome) for checks, arrows, contact and social icons to ensure crispness.

Performance: Compress images (use WebP where possible) and implement lazy loading (loading="lazy"). Minify and bundle CSS/JS for production. Defer non‑critical scripts.

SEO: Provide descriptive page titles and meta descriptions (as shown in the template’s source
radison.framer.website
). Use semantic HTML (<header>, <section>, <main>, <footer>) and proper heading hierarchy (<h1> in hero, <h2> in subsequent sections). Include Open Graph and Twitter meta tags with preview images. Add a robots.txt allowing search engines to index the site.

Accessibility: Ensure sufficient colour contrast (WCAG AA) between text and background; provide focus states for interactive elements; label form inputs; add aria-expanded attributes on accordions; and ensure all buttons are keyboard navigable.

Continuous improvement: Consider integrating analytics to monitor conversion events and A/B test variations of the CTA or pricing layout.