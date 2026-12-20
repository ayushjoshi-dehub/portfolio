import { motion } from "motion/react";
import MagneticButton from "./MagneticButton";
import { DURATION, MOTION_EASE } from "../lib/motion";

const HEADLINE_LINES = [
  "Ayush Joshi —",
  "Full-Stack Developer",
  "&amp; UI Engineer in Nepal.",
];

const HeroText = ({ shouldAnimate = true, enableMagnetic = true }) => {
  const staggerTransition = (index) =>
    shouldAnimate
      ? {
          duration: DURATION.reveal,
          delay: 0.08 + index * 0.07,
          ease: MOTION_EASE,
        }
      : { duration: 0 };

  return (
    <div className="relative z-10 mt-20 w-full max-w-3xl text-left md:mt-24">
      {/* Availability status */}
      <motion.div
        initial={shouldAnimate ? { opacity: 0, y: 12 } : false}
        animate={{ opacity: 1, y: 0 }}
        transition={staggerTransition(0)}
        className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-midnight/85 px-3.5 py-1.5 font-mono text-xs tracking-wider text-neutral-200 backdrop-blur-md"
      >
        <span className="relative flex size-2">
          <span className="absolute inline-flex size-full animate-ping rounded-full bg-mint opacity-75" />
          <span className="relative inline-flex size-2 rounded-full bg-mint" />
        </span>
        <span>Open for freelance, 2027</span>
      </motion.div>

      {/* Consistent desktop & mobile split-text masked headline */}
      <h1 className="font-display text-4xl font-bold leading-[1.06] tracking-tight text-white sm:text-6xl lg:text-[4.25rem]">
        {HEADLINE_LINES.map((line, index) => (
          <span key={line} className="block overflow-hidden">
            <motion.span
              className={`block ${index === 1 ? "text-aqua" : "text-white"}`}
              initial={shouldAnimate ? { y: "100%", opacity: 0 } : false}
              animate={{ y: 0, opacity: 1 }}
              transition={staggerTransition(index + 1)}
            >
              {line}
            </motion.span>
          </span>
        ))}
      </h1>

      {/* Clear role & outcome summary */}
      <motion.p
        initial={shouldAnimate ? { opacity: 0, y: 14 } : false}
        animate={{ opacity: 1, y: 0 }}
        transition={staggerTransition(4)}
        className="mt-6 max-w-2xl text-base leading-relaxed text-neutral-300 sm:text-xl"
      >
        I&apos;m <span className="font-semibold text-white">Ayush Joshi</span> —
        Computer Engineering student and full-stack developer in Nepal, crafting
        responsive websites, full-stack platforms, and AI features.
      </motion.p>

      {/* Primary, Secondary, and Resume CTAs */}
      <motion.div
        initial={shouldAnimate ? { opacity: 0, y: 14 } : false}
        animate={{ opacity: 1, y: 0 }}
        transition={staggerTransition(5)}
        className="mt-8 flex flex-wrap items-center gap-3.5"
      >
        <MagneticButton
          as="a"
          href="#contact"
          disabled={!enableMagnetic}
          data-cursor="OPEN"
          className="inline-flex items-center gap-2.5 rounded-full border border-aqua/60 bg-aqua px-6 py-3 font-mono text-xs font-semibold uppercase tracking-wider text-primary shadow-[0_10px_30px_rgba(51,194,204,0.28)] transition hover:bg-white"
        >
          <span>Hire me</span>
          <img src="/assets/arrow-right.svg" alt="" className="size-4 invert" />
        </MagneticButton>

        <MagneticButton
          as="a"
          href="#work"
          disabled={!enableMagnetic}
          data-cursor="VIEW"
          className="inline-flex items-center gap-2.5 rounded-full border border-white/20 bg-midnight/80 px-6 py-3 font-mono text-xs font-medium uppercase tracking-wider text-white backdrop-blur-md transition hover:border-white/50 hover:bg-white/10"
        >
          <span>View work</span>
        </MagneticButton>

        <a
          href="/Ayush-Joshi-Resume.pdf"
          download="Ayush-Joshi-Resume.pdf"
          className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 py-3 font-mono text-xs uppercase tracking-wider text-neutral-200 transition hover:border-amber/60 hover:text-white"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            className="size-4 text-amber"
            aria-hidden="true"
          >
            <path
              d="M12 4v11m0 0l-4-4m4 4l4-4M5 19h14"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span>Resume</span>
        </a>
      </motion.div>
    </div>
  );
};

export default HeroText;
