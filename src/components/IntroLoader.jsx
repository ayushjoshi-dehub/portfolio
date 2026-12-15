import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MOTION_EASE } from "../lib/motion";

const IntroLoader = ({ disabled = false, onComplete }) => {
  const [progress, setProgress] = useState(disabled ? 100 : 0);
  const [visible, setVisible] = useState(!disabled);

  useEffect(() => {
    if (disabled) {
      setVisible(false);
      onComplete?.();
      return;
    }

    let rafId;
    const start = performance.now();
    const duration = 1250; // 1.25s branded intro

    const tick = (now) => {
      const elapsed = now - start;
      const ratio = Math.min(elapsed / duration, 1);
      // Ease-out progress feel
      const eased = 1 - Math.pow(1 - ratio, 3);
      setProgress(Math.round(eased * 100));

      if (ratio < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          setVisible(false);
          onComplete?.();
        }, 160);
      }
    };

    rafId = requestAnimationFrame(tick);

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        cancelAnimationFrame(rafId);
        setVisible(false);
        onComplete?.();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [disabled, onComplete]);

  const skip = () => {
    setVisible(false);
    onComplete?.();
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.45, ease: MOTION_EASE }}
          className="fixed inset-0 z-[90] flex flex-col justify-between bg-primary px-6 py-8 sm:px-12 sm:py-10"
          role="dialog"
          aria-label="Portfolio loading intro"
        >
          <div className="flex items-center justify-between font-mono text-xs uppercase tracking-[0.2em] text-neutral-400">
            <span>Ayush Joshi // Portfolio</span>
            <button
              type="button"
              onClick={skip}
              className="cursor-pointer rounded-full border border-white/15 px-3.5 py-1.5 text-neutral-300 transition hover:border-aqua hover:text-white"
            >
              Skip intro
            </button>
          </div>

          <div className="my-auto max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-amber">
              Full-Stack Developer &amp; UI Engineer
            </p>
            <p className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
              From sketch to shipped.
            </p>
          </div>

          <div className="space-y-3">
            <div className="flex items-end justify-between font-mono text-xs text-neutral-400">
              <span>Initializing experience</span>
              <span className="text-2xl font-semibold tabular-nums text-white sm:text-3xl">
                {String(progress).padStart(2, "0")}%
              </span>
            </div>
            <div className="h-[2px] w-full overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full origin-left bg-gradient-to-r from-aqua to-amber transition-transform duration-100"
                style={{ transform: `scaleX(${progress / 100})` }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default IntroLoader;
