import { lazy, Suspense, useEffect, useRef, useState } from "react";
import HeroText from "../components/HeroText";
import ParallaxBackground from "../components/ParallaxBackground";

const HeroScene = lazy(() => import("../components/HeroScene"));

const Hero = ({
  shouldAnimate = true,
  enableHeavyEffects = true,
  isMobile = false,
}) => {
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
    if (!shouldAnimate) return;

    const onScroll = () => {
      const height = sectionRef.current?.offsetHeight || window.innerHeight || 1;
      scrollProgressRef.current = Math.min(1, Math.max(0, window.scrollY / height));
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [shouldAnimate]);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative flex min-h-screen w-full items-center overflow-hidden pb-16 pt-16"
    >
      {shouldAnimate ? (
        <ParallaxBackground />
      ) : (
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(circle_at_75%_30%,rgba(51,194,204,0.12),transparent_55%)]"
        />
      )}

      <div className="relative z-10 mx-auto w-full max-w-7xl c-space">
        <HeroText
          shouldAnimate={shouldAnimate}
          enableMagnetic={enableHeavyEffects}
        />
      </div>

      {shouldAnimate && (
        <figure
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full"
        >
          <Suspense fallback={null}>
            <HeroScene
              isVisible={isHeroVisible}
              isMobile={isMobile}
              scrollProgressRef={scrollProgressRef}
            />
          </Suspense>
        </figure>
      )}
    </section>
  );
};

export default Hero;
