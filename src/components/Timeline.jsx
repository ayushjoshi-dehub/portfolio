"use client";
import { useScroll, useTransform, motion } from "framer-motion";
import React, { useEffect, useRef, useState } from "react";
import SectionHeader from "./SectionHeader";

export const Timeline = ({ id, index = "03", eyebrow = "Timeline", title, subtitle, data }) => {
  const ref = useRef(null);
  const containerRef = useRef(null);
  const [height, setHeight] = useState(0);

  useEffect(() => {
    if (ref.current) {
      const rect = ref.current.getBoundingClientRect();
      setHeight(rect.height);
    }
  }, [ref]);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 10%", "end 50%"],
  });

  const heightTransform = useTransform(scrollYProgress, [0, 1], [0, height]);
  const opacityTransform = useTransform(scrollYProgress, [0, 0.1], [0, 1]);

  return (
    <section id={id} className="c-space section-spacing" ref={containerRef}>
      <SectionHeader
        index={index}
        eyebrow={eyebrow}
        title={title}
        subtitle={subtitle}
      />
      <div ref={ref} className="relative pb-20 mt-4">
        {data.map((item) => (
          <div
            key={`${item.title}-${item.job}`}
            className="flex justify-start pt-10 md:pt-32 md:gap-10"
          >
            <div className="sticky z-40 flex flex-col items-center self-start max-w-xs md:flex-row top-40 lg:max-w-sm md:w-full">
              <div className="absolute flex items-center justify-center w-10 h-10 rounded-full -left-[15px] bg-primary border border-white/10">
                <div className="w-3.5 h-3.5 rounded-full bg-aqua/80 shadow-[0_0_12px_rgba(51,194,204,0.6)]" />
              </div>
              <div className="flex-col hidden gap-1.5 font-bold md:flex md:pl-20">
                <span className="font-mono text-xs uppercase tracking-[0.18em] text-amber">
                  {item.date}
                </span>
                <h3 className="font-display text-2xl md:text-3xl text-white">
                  {item.title}
                </h3>
                <h3 className="text-lg font-medium text-neutral-400">
                  {item.job}
                </h3>
              </div>
            </div>

            <div className="relative w-full pl-20 pr-4 md:pl-4">
              <div className="block mb-4 text-left md:hidden">
                <span className="font-mono text-xs uppercase tracking-[0.18em] text-amber">
                  {item.date}
                </span>
                <h3 className="mt-1 font-display text-xl font-bold text-white">
                  {item.title}
                </h3>
                <h3 className="text-sm font-medium text-neutral-400">
                  {item.job}
                </h3>
              </div>
              <div className="rounded-2xl border border-white/[0.08] bg-obsidian/70 p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]">
                {item.contents.map((content, idx) => (
                  <p
                    className="mb-3 last:mb-0 text-sm md:text-base leading-relaxed font-normal text-neutral-300"
                    key={idx}
                  >
                    {content}
                  </p>
                ))}
              </div>
            </div>
          </div>
        ))}
        <div
          style={{
            height: height + "px",
          }}
          className="absolute md:left-1 left-1 top-0 overflow-hidden w-[2px] bg-[linear-gradient(to_bottom,var(--tw-gradient-stops))] from-transparent from-[0%] via-neutral-700 to-transparent to-[99%]  [mask-image:linear-gradient(to_bottom,transparent_0%,black_10%,black_90%,transparent_100%)] "
        >
          <motion.div
            style={{
              height: heightTransform,
              opacity: opacityTransform,
            }}
            className="absolute inset-x-0 top-0  w-[2px] bg-gradient-to-t from-aqua via-amber/60 to-transparent from-[0%] via-[15%] rounded-full"
          />
        </div>
      </div>
    </section>
  );
};
