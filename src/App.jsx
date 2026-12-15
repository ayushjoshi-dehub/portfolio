import { lazy, Suspense, useCallback, useEffect, useRef, useState } from "react";
import Lenis from "lenis";
import Navbar from "./sections/Navbar";
import Hero from "./sections/Hero";
import Projects from "./sections/Projects";
import Services from "./sections/Services";
import About from "./sections/About";
import Experiences from "./sections/Experiences";
import Contact from "./sections/Contact";
import Footer from "./sections/Footer";
import IntroLoader from "./components/IntroLoader";
import CustomCursor from "./components/CustomCursor";
import ChapterProgress from "./components/ChapterProgress";
import StickyHireButton from "./components/StickyHireButton";
import { useMotionPreference } from "./hooks/useMotionPreference";
import { gsap, ScrollTrigger } from "./lib/motion";

const SplashCursor = lazy(() => import("./components/SplashCursor"));

const SECTION_IDS = [
  "home",
  "work",
  "services",
  "about",
  "experience",
  "education",
  "contact",
];

const App = () => {
  const {
    isLite,
    toggleLiteMode,
    shouldAnimate,
    enableHeavyEffects,
    enableFluidCursor,
  } = useMotionPreference();

  const [activeSection, setActiveSection] = useState("home");
  const [scrollProgress, setScrollProgress] = useState(0);
  const [showStickyHire, setShowStickyHire] = useState(false);
  const lenisRef = useRef(null);

  // Sync Lenis smooth scroll with GSAP ScrollTrigger
  useEffect(() => {
    if (!shouldAnimate) return;

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => 1 - Math.pow(1 - t, 3),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on("scroll", ScrollTrigger.update);

    const tick = (time) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [shouldAnimate]);

  // Section-aware scroll spy + overall progress + sticky Hire CTA
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const maxScroll =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(maxScroll > 0 ? y / maxScroll : 0);
      setShowStickyHire(y > window.innerHeight * 0.65);

      const probe = y + 220;
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (probe >= el.offsetTop && probe < el.offsetTop + el.offsetHeight) {
          setActiveSection(id);
          break;
        }
      }
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleBackToTop = useCallback(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0);
    } else {
      window.scrollTo({ top: 0, behavior: shouldAnimate ? "smooth" : "auto" });
    }
  }, [shouldAnimate]);

  return (
    <div className="container mx-auto max-w-7xl">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <IntroLoader disabled={!shouldAnimate} />
      <CustomCursor enabled={enableHeavyEffects} />

      {enableFluidCursor && (
        <Suspense fallback={null}>
          <SplashCursor
            DENSITY_DISSIPATION={3.5}
            VELOCITY_DISSIPATION={2}
            PRESSURE={0.05}
            CURL={3}
            SPLAT_RADIUS={0.2}
            SPLAT_FORCE={6000}
            COLOR_UPDATE_SPEED={10}
            SHADING
            RAINBOW_MODE={false}
            COLOR="#ebe6f0"
          />
        </Suspense>
      )}

      <Navbar
        activeSection={activeSection}
        isLite={isLite}
        onToggleLite={toggleLiteMode}
      />

      <main id="main-content">
        <Hero
          shouldAnimate={shouldAnimate}
          enableHeavyEffects={enableHeavyEffects}
        />
        <Projects
          shouldAnimate={shouldAnimate}
          enableHeavyEffects={enableHeavyEffects}
        />
        <Services shouldAnimate={shouldAnimate} />
        <About enableHeavyEffects={enableHeavyEffects} />
        <Experiences />
        <Contact
          onBackToTop={handleBackToTop}
          enableMagnetic={enableHeavyEffects}
          enableHeavyEffects={enableHeavyEffects}
        />
      </main>

      <Footer isLite={isLite} onToggleLite={toggleLiteMode} />

      <ChapterProgress
        activeSection={activeSection}
        progress={scrollProgress}
      />
      <StickyHireButton
        visible={showStickyHire && activeSection !== "contact"}
        enableMagnetic={enableHeavyEffects}
      />
    </div>
  );
};

export default App;
