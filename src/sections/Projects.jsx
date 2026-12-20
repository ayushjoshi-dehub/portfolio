import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, LayoutGroup, motion } from "motion/react";
import Project, { CaseStudyCard } from "../components/Project";
import CaseStudyView from "../components/CaseStudyView";
import SectionHeader from "../components/SectionHeader";
import { myProjects } from "../constants";
import { gsap, GSAP_EASE } from "../lib/motion";

const FILTERS = ["All", "Web", "AI", "Research", "Hardware"];

const Projects = ({ shouldAnimate = true, enableHeavyEffects = true }) => {
  const [selectedProject, setSelectedProject] = useState(null);
  const [activeFilter, setActiveFilter] = useState("All");
  const [activeIndex, setActiveIndex] = useState(0);

  const cardsRef = useRef(null);

  const featuredProjects = useMemo(
    () => myProjects.filter((project) => project.featured),
    []
  );

  const filteredMoreWork = useMemo(() => {
    const pool = myProjects.filter((project) => !project.featured);
    if (activeFilter === "All") return pool;
    return pool.filter((project) => project.domain === activeFilter);
  }, [activeFilter]);

  useEffect(() => {
    if (!shouldAnimate || !cardsRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".case-study-card", {
        y: 30,
        opacity: 0,
        duration: 0.75,
        stagger: 0.12,
        ease: GSAP_EASE,
        clearProps: "transform",
        scrollTrigger: {
          trigger: cardsRef.current,
          start: "top 82%",
          once: true,
        },
      });
    }, cardsRef);

    return () => ctx.revert();
  }, [shouldAnimate]);

  const handleFilterChange = (filter) => {
    setActiveFilter(filter);
    setActiveIndex(0);
  };

  const showProject = useCallback(
    (index) => {
      if (filteredMoreWork.length === 0) return;
      setActiveIndex(
        (index + filteredMoreWork.length) % filteredMoreWork.length
      );
    },
    [filteredMoreWork.length]
  );

  const handleKeyDown = (event) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      showProject(activeIndex + 1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      showProject(activeIndex - 1);
    }
  };

  const handlePanEnd = (_, info) => {
    if (Math.abs(info.offset.x) > 40) {
      showProject(activeIndex + (info.offset.x < 0 ? 1 : -1));
    }
  };

  // Auto-advance the More Work carousel
  useEffect(() => {
    if (!shouldAnimate || filteredMoreWork.length === 0) return;
    const timer = setInterval(() => showProject(activeIndex + 1), 4000);
    return () => clearInterval(timer);
  }, [shouldAnimate, filteredMoreWork.length, activeIndex, showProject]);

  const nextProject = useMemo(() => {
    if (!selectedProject) return null;
    const idx = myProjects.findIndex((p) => p.id === selectedProject.id);
    if (idx === -1) return null;
    return myProjects[(idx + 1) % myProjects.length];
  }, [selectedProject]);

  return (
    <LayoutGroup>
      <section className="c-space mt-20 md:mt-28" id="work">
        <SectionHeader
          index="01"
          eyebrow="Selected Work"
          title="Case Studies That Shipped"
          subtitle="Four flagship builds showing problem, role, solution, and outcome. Click any project for the full breakdown."
        />

        {/* 4 Flagship Case Studies */}
        <div
          ref={cardsRef}
          className="relative mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2"
        >
          {featuredProjects.map((project) => (
            <CaseStudyCard
              key={project.id}
              project={project}
              enableParallax={enableHeavyEffects}
              onOpen={setSelectedProject}
            />
          ))}
        </div>

        {/* More Work: Filterable 3D Coverflow Carousel */}
        <div className="mt-20 border-t border-white/[0.08] pt-12">
          <div className="flex flex-wrap items-end justify-between gap-5">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-amber">
                More Work
              </p>
              <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Full-Stack, AI, Research &amp; Hardware Builds
              </h3>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div
                role="tablist"
                aria-label="Filter more work by discipline"
                className="flex flex-wrap gap-2"
              >
                {FILTERS.map((filter) => {
                  const isSelected = activeFilter === filter;
                  return (
                    <button
                      key={filter}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => handleFilterChange(filter)}
                      className={`cursor-pointer rounded-full border px-3.5 py-1.5 font-mono text-xs transition ${
                        isSelected
                          ? "border-aqua/70 bg-aqua/15 text-white"
                          : "border-white/10 bg-midnight/80 text-neutral-400 hover:border-white/25 hover:text-white"
                      }`}
                    >
                      {filter}
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => showProject(activeIndex - 1)}
                  aria-label="Previous project"
                  className="grid size-10 cursor-pointer place-items-center rounded-full border border-white/15 bg-midnight transition hover:border-aqua hover:bg-white/5"
                >
                  <img
                    src="/assets/arrow-right.svg"
                    alt=""
                    className="size-4 rotate-180"
                  />
                </button>
                <button
                  type="button"
                  onClick={() => showProject(activeIndex + 1)}
                  aria-label="Next project"
                  className="grid size-10 cursor-pointer place-items-center rounded-full border border-white/15 bg-midnight transition hover:border-aqua hover:bg-white/5"
                >
                  <img src="/assets/arrow-right.svg" alt="" className="size-4" />
                </button>
              </div>
            </div>
          </div>

          <motion.div
            className="project-coverflow relative mx-auto mt-8 h-[34rem] w-full overflow-hidden"
            role="region"
            aria-label="More projects coverflow carousel"
            tabIndex={0}
            onKeyDown={handleKeyDown}
            onPanEnd={handlePanEnd}
            style={{ touchAction: "pan-y" }}
          >
            {filteredMoreWork.map((project, index) => {
              const offset = index - activeIndex;
              const halfway = filteredMoreWork.length / 2;
              const distance =
                offset > halfway
                  ? offset - filteredMoreWork.length
                  : offset < -halfway
                    ? offset + filteredMoreWork.length
                    : offset;

              return (
                <Project
                  key={project.id}
                  project={project}
                  distance={distance}
                  total={filteredMoreWork.length}
                  isActive={distance === 0}
                  onSelect={() => showProject(index)}
                  onOpen={setSelectedProject}
                />
              );
            })}
          </motion.div>

          <div className="mt-2 flex items-center justify-between font-mono text-xs text-neutral-500">
            <p>Drag, swipe, or use the arrow keys to explore.</p>
            <p aria-live="polite">
              {String(activeIndex + 1).padStart(2, "0")} /{" "}
              {String(filteredMoreWork.length).padStart(2, "0")}
            </p>
          </div>
        </div>

        <AnimatePresence>
          {selectedProject && (
            <CaseStudyView
              project={selectedProject}
              nextProject={nextProject}
              onSelectProject={setSelectedProject}
              onClose={() => setSelectedProject(null)}
            />
          )}
        </AnimatePresence>
      </section>
    </LayoutGroup>
  );
};

export default Projects;
