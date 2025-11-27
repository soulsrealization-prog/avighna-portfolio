# Design Guidelines: Avighna Infra & Interiors Portfolio Website

## Design Approach

**Reference-Based Approach**: Drawing inspiration from premium architecture and interior design firms (Studio McGee, Renzo Piano Building Workshop, Bjarke Ingels Group) to create a sophisticated, image-forward portfolio that communicates quality craftsmanship and design excellence.

**Core Principles**:
- Visual storytelling through stunning project photography
- Generous whitespace for breathing room and elegance
- Refined typography hierarchy that doesn't compete with imagery
- Asymmetric layouts for visual interest while maintaining balance

---

## Typography System

**Font Stack**: Playfair Display (headings), Inter (body text)

**Scale**:
- Hero Headlines: text-5xl md:text-7xl font-light tracking-tight (48-72px)
- Section Titles: text-4xl font-light tracking-tight (36px)
- Project Titles: text-2xl font-normal (24px)
- Body Text: text-lg font-light leading-relaxed (18px)
- Labels/Metadata: text-sm font-medium tracking-wide uppercase (14px)
- Captions: text-base font-light (16px)

**Treatment**: Use font-light for headlines to convey sophistication, font-normal for project names, font-medium for labels and CTAs. Letter-spacing on uppercase labels (tracking-wide).

---

## Layout System

**Spacing Primitives**: Tailwind units of 4, 8, 12, 16, 24, 32 for premium feel
- Section padding: py-24 md:py-32 (generous vertical rhythm)
- Content spacing: gap-12 to gap-16
- Card padding: p-8 to p-12
- Container max-width: max-w-7xl

**Grid Structure**:
- Hero: Full-bleed with content overlay
- Project Gallery: Masonry grid (md:grid-cols-2 lg:grid-cols-3)
- Services: 2-column layout (md:grid-cols-2)
- Testimonials: Single column centered max-w-4xl
- Contact: 2-column split (form + info/map)

---

## Component Library

### Navigation
**Header**: Fixed/sticky navigation with transparent-to-solid transition on scroll, logo left, menu items center, contact CTA right. Height h-20, minimal styling for elegance.

**Footer**: Comprehensive 4-column grid including quick links, services list, contact info, social media. Newsletter signup section above footer. Copyright and legal links at bottom.

### Hero Section
Full-viewport height (min-h-screen) with large-scale project photography. Left-aligned content overlay with:
- Company name (text-sm uppercase tracking-widest)
- Hero headline emphasizing craftsmanship
- Subheadline describing expertise
- Two CTAs: "View Projects" (primary), "Get Consultation" (secondary)
- All buttons use backdrop-blur-md bg-white/10 treatment

### Project Gallery
**Filter Bar**: Horizontal category tabs (All, Residential, Commercial, Hospitality) with active state underline treatment.

**Project Cards**: Staggered masonry layout with hover effects. Each card includes:
- Full-bleed project image (aspect-ratio: 4/3)
- Gradient overlay on hover revealing project details
- Project name (text-xl) and category (text-sm uppercase)
- View details link with arrow icon

**Project Detail Modal/Page**: Large hero image, project specs sidebar (location, year, size, scope), description paragraphs, additional image gallery (2-3 column grid), related projects carousel.

### Services Section
**Layout**: 2-column grid with each service featuring:
- Large icon or number indicator
- Service title (text-2xl)
- Description paragraph (max-w-md)
- Key deliverables as bullet points

**Services Offered**: Interior Design, Space Planning, Project Management, Turnkey Solutions, Renovation & Remodeling, Custom Furniture Design.

### About Section
**Split Layout**: Image collage (2x2 grid) on left, company story on right. Include:
- Company history and philosophy
- Team introduction
- Years of experience metric
- Projects completed stat
- Awards/certifications badges

### Testimonials
**Carousel**: Centered testimonial cards (max-w-3xl) with:
- Large quote marks decoration
- Testimonial text (text-xl font-light)
- Client photo (circular, w-16 h-16)
- Client name and project type
- Navigation dots below

### Contact Section
**2-Column Layout**:
- Left: Contact form with fields (Name, Email, Phone, Project Type dropdown, Message textarea, Budget range slider)
- Right: Office address with embedded map, phone/email links, business hours, social media icons

Form styling: Minimal underline inputs, rounded-md with subtle border, floating labels, primary button for submit.

---

## Images

**Critical for Success**: This is a visually-driven portfolio site. Images are essential throughout.

**Hero Section**: Full-bleed, high-resolution interior design shot showing completed luxury project (living room or entrance with dramatic lighting). Minimum 1920x1080.

**Project Gallery**: 15-20 high-quality project photos showing various spaces (kitchens, living rooms, bedrooms, commercial spaces). Mix of wide shots and detail shots. Professional photography style.

**About Section**: 4 images - team in action, design process sketches, construction work, finished detail shots.

**Service Icons**: Simple line icons from Heroicons (pencil, cube, calendar, hammer, etc.)

**Testimonial Photos**: 3-5 client headshots (professional, circular crop)

**Image Treatment**: All project images use subtle hover scale effect (scale-105) with smooth transition. Lazy loading for performance.

---

## Animations

**Refined Motion**:
- Smooth scroll behavior for anchor links
- Image hover: scale-105 with duration-500
- Fade-in on scroll for section titles (opacity + translateY)
- Project card hover: gradient overlay slide-up effect
- NO excessive parallax or scroll-jacking

---

## Page Structure Summary

1. **Navigation**: Fixed header with logo, menu, CTA
2. **Hero**: Full-screen image with overlay content and dual CTAs
3. **Services**: 2-column grid (6 services total)
4. **Project Gallery**: Filter bar + masonry grid (12-18 projects)
5. **About**: Split layout with images and company story
6. **Testimonials**: Centered carousel (3-5 testimonials)
7. **Contact**: 2-column form + info with map
8. **Footer**: 4-column comprehensive footer with newsletter

**Total Sections**: 8 complete, feature-rich sections creating a premium, comprehensive portfolio experience.