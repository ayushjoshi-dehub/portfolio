import { lazy, Suspense, useRef } from "react";
import Card from "../components/Card";
import CopyEmailButton from "../components/CopyEmailButton";
import { Frameworks } from "../components/Frameworks";
import Marquee from "../components/Marquee";
import SectionHeader from "../components/SectionHeader";
import { proofPoints, SITE_META, techMarquee } from "../constants";

const Globe = lazy(() =>
  import("../components/globe").then((mod) => ({ default: mod.Globe }))
);

const About = ({ enableHeavyEffects = true }) => {
  const grid2Container = useRef();

  return (
    <section className="c-space mt-24 md:mt-32" id="about">
      <SectionHeader
        index="03"
        eyebrow="About"
        title="Builder Focused on Real Outcomes"
        subtitle="Computer Engineering undergraduate & full-stack developer based in Kathmandu, shipping clean web products and applied AI systems."
      />

      {/* Story + Photo + Proof Points */}
      <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="flex flex-col justify-between rounded-2xl border border-white/[0.08] bg-obsidian/90 p-6 sm:p-8 lg:col-span-8">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center">
            <img
              src="/assets/profile.webp"
              alt={`${SITE_META.name} portrait`}
              loading="lazy"
              width="96"
              height="96"
              className="size-24 shrink-0 rounded-2xl border border-aqua/40 object-cover"
            />
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-amber">
                {SITE_META.location} · Remote-ready
              </p>
              <h3 className="mt-1 font-display text-2xl font-bold text-white">
                {SITE_META.name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-neutral-300 sm:text-base">
                I work across frontend UI engineering, backend Node/Python APIs,
                and AI retrieval workflows—turning unclear product ideas into
                fast, maintainable software that users enjoy.
              </p>
              <p className="mt-6 text-sm leading-relaxed text-neutral-300 sm:text-base max-w-lg">
                I am Ayush Joshi, a full-stack developer and UI engineer based
                in Kathmandu, Nepal. I build responsive React interfaces,
                Node.js and Python backends, REST APIs, and AI-powered
                applications using retrieval-augmented generation. My work
                spans travel platforms, real-time messaging apps, developer
                component hubs, geospatial ML tools, and embedded hardware
                projects. I am currently pursuing a Computer Engineering
                degree and am open to freelance, contract, and full-time
                opportunities with startups and small businesses worldwide. I
                specialize in turning unclear product ideas into fast,
                maintainable software that users enjoy, with a focus on
                performance, accessibility, and clean code.
              </p>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-4 border-t border-white/[0.08] pt-6 sm:grid-cols-4">
            {proofPoints.map((item) => (
              <div key={item.label}>
                <p className="font-display text-2xl font-bold text-white sm:text-3xl">
                  {item.value}
                </p>
                <p className="mt-1 font-mono text-[11px] uppercase tracking-wider text-neutral-400">
                  {item.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="grid-special-color flex flex-col items-center justify-center gap-4 text-center lg:col-span-4">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-white/80">
            {SITE_META.availability}
          </p>
          <p className="font-display text-2xl font-bold text-white">
            Have a project in mind?
          </p>
          <CopyEmailButton />
        </div>
      </div>

      {/* Tech Stack Marquee */}
      <div className="relative mt-6 overflow-hidden rounded-2xl border border-white/[0.08] bg-obsidian/70 py-3">
        <Marquee pauseOnHover className="[--duration:26s]">
          {techMarquee.map((tech) => (
            <span
              key={tech}
              className="mx-3 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-neutral-300"
            >
              <span className="size-1.5 rounded-full bg-aqua/80" />
              {tech}
            </span>
          ))}
        </Marquee>
        <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-primary to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-primary to-transparent" />
      </div>

      {/* Interactive Bento */}
      <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-6 md:auto-rows-[17rem]">
        {/* Grid 1 */}
        <div className="flex items-end grid-default-color grid-1">
          <img
            src="/assets/coding-pov.webp"
            alt="Code editor workspace illustration"
            loading="lazy"
            width="1200"
            height="735"
            className="absolute scale-[1.75] -right-20 -top-4 md:scale-[3] md:left-50 md:inset-y-10 lg:scale-[2.5]"
          />
          <div className="z-10">
            <p className="headtext">End-to-End Engineering</p>
            <p className="subtext">
              From responsive React interfaces to Express/FastAPI services,
              Docker containers, and database-backed deployments.
            </p>
          </div>
          <div className="pointer-events-none absolute inset-x-0 -bottom-4 h-1/2 sm:h-1/3 bg-linear-to-t from-obsidian" />
        </div>

        {/* Grid 2 */}
        <div className="grid-default-color grid-2">
          <div
            ref={grid2Container}
            className="flex items-center justify-center w-full h-full"
          >
            <p className="flex items-end text-4xl font-display text-gray-500/80">
              CODE IS CRAFT
            </p>
            <Card
              style={{ rotate: "75deg", top: "30%", left: "20%" }}
              text="GRASP"
              containerRef={grid2Container}
            />
            <Card
              style={{ rotate: "-30deg", top: "60%", left: "45%" }}
              text="SOLID"
              containerRef={grid2Container}
            />
            <Card
              style={{ rotate: "90deg", bottom: "30%", left: "70%" }}
              text="Design Patterns"
              containerRef={grid2Container}
            />
            <Card
              style={{ rotate: "-45deg", top: "55%", left: "0%" }}
              text="Clean UI"
              containerRef={grid2Container}
            />
            <Card
              style={{ rotate: "20deg", top: "10%", left: "38%" }}
              text="API Design"
              containerRef={grid2Container}
            />
          </div>
        </div>

        {/* Grid 3 */}
        <div className="grid-black-color grid-3">
          <div className="z-10 w-[55%]">
            <p className="headtext">Time Zone</p>
            <p className="subtext">
              Based in Kathmandu, Nepal (UTC+5:45), collaborating seamlessly
              with global remote teams.
            </p>
          </div>
          {enableHeavyEffects && (
            <figure className="absolute left-[30%] top-[10%]">
              <Suspense fallback={null}>
                <Globe />
              </Suspense>
            </figure>
          )}
        </div>

        {/* Grid 5 */}
        <div className="grid-default-color grid-5 md:col-span-6">
          <div className="z-10 md:w-[48%]">
            <p className="headtext">Core Stack</p>
            <p className="subtext">
              JavaScript, TypeScript, React, Node.js, Express, MongoDB, Python,
              FastAPI, Docker, and applied AI workflows.
            </p>
          </div>
          <div className="absolute inset-y-0 md:inset-y-6 w-full h-full start-[50%] md:scale-115">
            <Frameworks />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
