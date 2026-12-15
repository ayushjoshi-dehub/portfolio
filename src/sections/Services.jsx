import { useEffect, useRef } from "react";
import SectionHeader from "../components/SectionHeader";
import { services } from "../constants";
import { gsap, GSAP_EASE } from "../lib/motion";

const ICONS = {
  layout: (
    <svg viewBox="0 0 24 24" fill="none" className="size-5 text-aqua" aria-hidden="true">
      <rect x="3" y="4" width="18" height="16" rx="3" stroke="currentColor" strokeWidth="1.6" />
      <path d="M3 9.5h18M9 9.5V20" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  ),
  server: (
    <svg viewBox="0 0 24 24" fill="none" className="size-5 text-amber" aria-hidden="true">
      <rect x="4" y="4" width="16" height="6.5" rx="2" stroke="currentColor" strokeWidth="1.6" />
      <rect x="4" y="13.5" width="16" height="6.5" rx="2" stroke="currentColor" strokeWidth="1.6" />
      <circle cx="8" cy="7.25" r="1" fill="currentColor" />
      <circle cx="8" cy="16.75" r="1" fill="currentColor" />
    </svg>
  ),
  sparkles: (
    <svg viewBox="0 0 24 24" fill="none" className="size-5 text-mint" aria-hidden="true">
      <path
        d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path d="M18.5 16l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8.8-2.2z" fill="currentColor" />
    </svg>
  ),
  rocket: (
    <svg viewBox="0 0 24 24" fill="none" className="size-5 text-lavender" aria-hidden="true">
      <path
        d="M14.5 4.5c3 0 5 2 5 5 0 4.5-4.5 8.5-9 10l-3-3c1.5-4.5 5.5-12 7-12z"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path d="M7.5 16.5l-3 3M9.5 14.5l-3-1" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  ),
};

const Services = ({ shouldAnimate = true }) => {
  const gridRef = useRef(null);

  useEffect(() => {
    if (!shouldAnimate || !gridRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".service-card", {
        y: 28,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
        ease: GSAP_EASE,
        clearProps: "transform",
        scrollTrigger: {
          trigger: gridRef.current,
          start: "top 82%",
          once: true,
        },
      });
    }, gridRef);

    return () => ctx.revert();
  }, [shouldAnimate]);

  return (
    <section id="services" className="c-space mt-24 md:mt-32">
      <SectionHeader
        index="02"
        eyebrow="Services"
        title="How I Help Teams Ship"
        subtitle="Focused engineering engagements designed to take ideas from prototype to reliable production."
      />

      <div
        ref={gridRef}
        className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
      >
        {services.map((service) => (
          <article
            key={service.id}
            className="service-card group flex flex-col rounded-2xl border border-white/[0.08] bg-obsidian/90 p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] transition-[border-color,transform] duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-aqua/40"
          >
            <div className="flex items-center justify-between">
              <div className="grid size-10 place-items-center rounded-xl border border-white/10 bg-white/[0.04]">
                {ICONS[service.icon]}
              </div>
              <span className="font-mono text-xs text-neutral-500">
                {service.id}
              </span>
            </div>

            <h3 className="mt-5 font-display text-xl font-semibold tracking-tight text-white">
              {service.title}
            </h3>

            <p className="mt-2.5 mb-5 text-sm leading-relaxed text-neutral-400">
              {service.summary}
            </p>

            <ul className="mt-auto space-y-1.5 border-t border-white/[0.07] pt-4">
              {service.deliverables.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2 font-mono text-[11px] text-neutral-300"
                >
                  <span className="size-1 rounded-full bg-aqua/80" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
};

export default Services;
