import { lazy, Suspense, useEffect, useRef, useState } from "react";
import HeroText from "../components/HeroText";
import ParallaxBackground from "../components/ParallaxBackground";

const HeroScene = lazy(() => import("../components/HeroScene"));

const Hero = ({ shouldAnimate = true, enableHeavyEffects = true }) => {
  const sectionRef = useRef(null);
  const scrollProgressRef = useRef(0);
  const [isHeroVisible, setIsHeroVisible] = useState(true);

  // Pause 3D canvas rendering when Hero scrolls off-screen
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      ([entry]) => setIsHeroVisible(entry.isIntersecting),
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Track normalized scroll progress across Hero for Astronaut drift & scale
  useEffect(() => {
    if (!enableHeavyEffects) return;

    const onScroll = () => {
      const height = sectionRef.current?.offsetHeight || window.innerHeight || 1;
      scrollProgressRef.current = Math.min(1, Math.max(0, window.scrollY / height));
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [enableHeavyEffects]);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden pb-16 pt-12 c-space"
    >
      {shouldAnimate ? (
        <ParallaxBackground />
      ) : (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(circle_at_75%_30%,rgba(51,194,204,0.12),transparent_55%)]"
        />
      )}

      <HeroText
        shouldAnimate={shouldAnimate}
        enableMagnetic={enableHeavyEffects}
      />

      {enableHeavyEffects && (
        <figure
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
        >
          <Suspense fallback={null}>
            <HeroScene
              isVisible={isHeroVisible}
              scrollProgressRef={scrollProgressRef}
            />
          </Suspense>
        </figure>
      )}
    </section>
  );
};

export default Hero;
