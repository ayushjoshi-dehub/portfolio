# Ayush Joshi — Portfolio Website

**Computer Engineering Student · Full-Stack Developer & UI Engineer**

Personal portfolio built with **React 19**, **Vite 6**, **Tailwind CSS v4**, **React Three Fiber**, **Lenis**, **GSAP + ScrollTrigger**, and **Motion**. Designed around a space-themed narrative flow with scroll-linked 3D effects, structured case studies, and Lighthouse-focused performance optimizations.

---

## Key Features

- **Client-Focused Hero & Conversion:** Clear value proposition, availability status (`Open for freelance, 2027`), primary/secondary CTAs, downloadable resume PDF, and a sticky **Hire me** action after the hero.
- **Smooth Motion System:** Lenis smooth scroll synced with GSAP `ScrollTrigger`, scroll-linked 3D Astronaut drift, split-text headline reveals, magnetic buttons, and a desktop-only custom cursor follower—all using `cubic-bezier(0.22, 1, 0.36, 1)` and respecting `prefers-reduced-motion`.
- **Selected Case Studies & More Work Coverflow:** Top client/engineering projects presented as Problem / Role / Solution / Result case studies, followed by a filterable (`All`, `Web`, `AI`, `Research`, `Hardware`) 3D coverflow carousel with shared-element (`layoutId`) transitions.
- **Performance Guardrails:** Draco + WebP optimized 3D Astronaut GLB (`225 KB`), WebP imagery with `loading="lazy"`, `IntersectionObserver` pausing the 3D canvas off-screen, `dpr` capping, code-split vendor chunks, automatic disabling of `SplashCursor` on mobile/low-power devices, and a **Lite version** toggle (`?lite=1`).
- **SEO & Accessibility:** Canonical URL, Open Graph & Twitter metadata, semantic landmarks, skip-to-content link, visible focus rings, and validated EmailJS contact form with WhatsApp/email quick links.

---

## Tech Stack

- **Core:** React 19, Vite 6, Tailwind CSS v4
- **3D & Shaders:** Three.js, `@react-three/fiber`, `@react-three/drei`, `cobe`
- **Motion:** `lenis`, `gsap` (`ScrollTrigger`), `motion`
- **Contact:** `@emailjs/browser`

---

## Getting Started

```bash
git clone https://github.com/ayushjoshi-dehub/portfolio.git
cd portfolio
npm install
npm run dev
```

### Scripts

- `npm run dev` — Start Vite development server
- `npm run build` — Production build to `dist/` (code-split chunks)
- `npm run preview` — Preview production build locally
- `npm run lint` — Run ESLint

---

## Deployment

Configured for zero-config static deployment on **Vercel** or **Netlify** (`npm run build` -> `dist/`).

- Live URL: [joshiayush.com.np](https://joshiayush.com.np)
- Mirror: [joshiayush.netlify.app](https://joshiayush.netlify.app)

---

## Contact

- **Email:** [joshiayush067@gmail.com](mailto:joshiayush067@gmail.com)
- **GitHub:** [github.com/ayushjoshi-dehub](https://github.com/ayushjoshi-dehub)
- **LinkedIn:** [linkedin.com/in/ayush-joshi-131052259](https://www.linkedin.com/in/ayush-joshi-131052259)
