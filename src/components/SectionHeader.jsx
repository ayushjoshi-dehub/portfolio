import { motion } from "motion/react";
import { DURATION, MOTION_EASE, VIEWPORT_CONFIG } from "../lib/motion";

/**
 * Editorial numbered chapter header with mask-reveal animation on scroll.
 */
const SectionHeader = ({ index, eyebrow, title, subtitle, action }) => {
  return (
    <div className="flex flex-wrap items-end justify-between gap-6 border-b border-white/[0.08] pb-6">
      <div className="max-w-2xl">
        <div className="section-eyebrow">
          <span className="inline-block size-1.5 rounded-full bg-amber shadow-[0_0_8px_rgba(240,179,92,0.8)]" />
          <span className="text-amber/90">{index}</span>
          <span className="text-white/20">/</span>
          <span>{eyebrow}</span>
        </div>
        <div className="overflow-hidden">
          <motion.h2
            initial={{ y: "100%", opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={VIEWPORT_CONFIG}
            transition={{ duration: DURATION.reveal, ease: MOTION_EASE }}
            className="text-heading"
          >
            {title}
          </motion.h2>
        </div>
        {subtitle && (
          <p className="mt-3 text-sm leading-relaxed text-neutral-400 md:text-base">
            {subtitle}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
};

export default SectionHeader;
