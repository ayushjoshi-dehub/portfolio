import { useRef } from "react";
import { motion } from "motion/react";

const getLiveLink = (links = []) =>
  links.find((link) => !link.label.toLowerCase().includes("github"));

const ProjectImageFrame = ({
  id,
  category,
  title,
  image,
  links,
  parallaxRef,
  sharedLayout = false,
}) => {
  const liveLink = getLiveLink(links);

  return (
    <motion.div
      layoutId={sharedLayout ? `project-media-${id}` : undefined}
      className="relative flex aspect-[16/10] shrink-0 items-center justify-center overflow-hidden border-b border-white/[0.08] bg-navy"
    >
      <div
        ref={parallaxRef}
        className="size-full transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform"
      >
        <img
          src={image}
          alt={`${title} application screenshot`}
          width="1200"
          height="750"
          loading="lazy"
          className="size-full object-cover scale-105 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-110"
        />
      </div>

      <div className="absolute inset-x-0 top-0 flex items-center justify-between px-4 pt-3.5">
        <span className="rounded-full border border-white/15 bg-black/75 px-2.5 py-1 font-mono text-[11px] uppercase tracking-wider text-neutral-200 backdrop-blur-md">
          {category}
        </span>
        {liveLink ? (
          <span className="inline-flex items-center gap-1.5 rounded-full border border-mint/35 bg-black/75 px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest text-mint backdrop-blur-md">
            <span className="size-1.5 rounded-full bg-mint shadow-[0_0_8px_rgba(87,219,150,0.9)]" />
            Live
          </span>
        ) : (
          <span className="rounded-full border border-white/10 bg-black/70 px-2.5 py-1 font-mono text-[11px] text-amber/90 backdrop-blur-md">
            {String(id).padStart(2, "0")}
          </span>
        )}
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-midnight to-transparent" />
    </motion.div>
  );
};

/**
 * Large Selected Case Study card showing Problem, Role, Solution, Result, Tech & Live link.
 */
export const CaseStudyCard = ({ project, enableParallax = true, onOpen }) => {
  const parallaxRef = useRef(null);

  const handleMouseMove = (e) => {
    if (!enableParallax || !parallaxRef.current) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const xRatio = (e.clientX - rect.left) / rect.width - 0.5;
    const yRatio = (e.clientY - rect.top) / rect.height - 0.5;
    parallaxRef.current.style.transform = `translate3d(${(-xRatio * 14).toFixed(1)}px, ${(-yRatio * 10).toFixed(1)}px, 0)`;
  };

  const handleMouseLeave = () => {
    if (!parallaxRef.current) return;
    parallaxRef.current.style.transform = "translate3d(0px, 0px, 0)";
  };

  return (
    <motion.article
      layoutId={`project-card-${project.id}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={() => onOpen(project)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onOpen(project);
        }
      }}
      tabIndex={0}
      role="button"
      data-cursor="VIEW"
      aria-label={`Open case study for ${project.title}`}
      className="case-study-card group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-midnight/90 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] transition-[border-color,transform,box-shadow] duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-aqua/50 hover:shadow-[0_24px_60px_rgba(0,0,0,0.5)]"
    >
      <ProjectImageFrame
        id={project.id}
        category={project.category}
        title={project.title}
        image={project.image}
        links={project.links}
        parallaxRef={parallaxRef}
        sharedLayout
      />

      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-amber">
              {project.role}
            </p>
            <h3 className="mt-1 font-display text-2xl font-bold tracking-tight text-white transition-colors group-hover:text-aqua">
              {project.title}
            </h3>
          </div>
          <span className="font-mono text-xs text-neutral-500">
            #{String(project.id).padStart(2, "0")}
          </span>
        </div>

        <dl className="mt-4 space-y-2 text-sm">
          <div>
            <dt className="inline font-mono text-[11px] uppercase tracking-wider text-neutral-500">
              Problem:{" "}
            </dt>
            <dd className="inline text-neutral-300">{project.problem}</dd>
          </div>
          <div>
            <dt className="inline font-mono text-[11px] uppercase tracking-wider text-neutral-500">
              Solution:{" "}
            </dt>
            <dd className="inline text-neutral-300">{project.solution}</dd>
          </div>
          <div>
            <dt className="inline font-mono text-[11px] uppercase tracking-wider text-aqua">
              Result:{" "}
            </dt>
            <dd className="inline text-neutral-200">{project.result}</dd>
          </div>
        </dl>

        <div className="mt-5 mb-6 flex flex-wrap gap-1.5">
          {(project.tags || []).slice(0, 4).map((tag) => (
            <span
              key={tag.id || tag.name}
              className="rounded-md border border-white/[0.08] bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-neutral-300"
            >
              {tag.name}
            </span>
          ))}
        </div>

        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.07] pt-4">
          <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-white transition-colors group-hover:text-aqua">
            Read case study
            <img src="/assets/arrow-right.svg" alt="" className="size-3.5" />
          </span>

          {(project.links || []).length > 0 && (
            <div
              className="flex items-center gap-2"
              onClick={(e) => e.stopPropagation()}
            >
              {project.links.slice(0, 2).map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-neutral-300 transition hover:border-aqua/50 hover:text-white"
                >
                  {link.label.replace("Live application", "Live")}
                  <img src="/assets/arrow-up.svg" alt="" className="size-3" />
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </motion.article>
  );
};

/**
 * 3D Coverflow Carousel slide for "More Work" with shared-element transition.
 */
const Project = ({
  project,
  distance,
  total,
  isActive,
  onSelect,
  onOpen,
}) => {
  const distanceFromCenter = Math.abs(distance);
  const isHidden = distanceFromCenter > 2;
  const visibleTags = (project.tags || []).slice(0, 3);

  return (
    <motion.article
      initial={false}
      animate={{
        x: distance * 195,
        y: distanceFromCenter * 18,
        scale: Math.max(0.55, 1 - distanceFromCenter * 0.16),
        rotateY: distance * -8,
        opacity: Math.max(0, 1 - distanceFromCenter * 0.44),
      }}
      transition={{ type: "spring", stiffness: 260, damping: 28 }}
      style={{
        zIndex: 100 - distanceFromCenter,
        visibility: isHidden ? "hidden" : "visible",
        pointerEvents: isHidden ? "none" : "auto",
        marginLeft: "calc(min(86vw, 22rem) / -2)",
        marginTop: "-15.5rem",
        transformStyle: "preserve-3d",
      }}
      className={`group absolute left-1/2 top-1/2 flex h-[31rem] w-[min(86vw,22rem)] cursor-pointer flex-col overflow-hidden rounded-2xl border shadow-2xl ${
        isActive
          ? "border-aqua/70 bg-midnight shadow-[0_0_32px_rgba(51,194,204,0.2)]"
          : "border-white/10 bg-[#0b1020]"
      }`}
      role={isActive ? "group" : "button"}
      aria-roledescription="slide"
      aria-label={
        isActive
          ? `${project.title}, project ${project.id} of ${total}`
          : `Select ${project.title}, project ${project.id} of ${total}`
      }
      aria-hidden={isHidden || undefined}
      tabIndex={isHidden ? -1 : 0}
      data-cursor={isActive ? "VIEW" : "OPEN"}
      onClick={() => {
        if (!isActive) {
          onSelect();
        } else {
          onOpen(project);
        }
      }}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          if (!isActive) onSelect();
          else onOpen(project);
        }
      }}
    >
      <ProjectImageFrame
        id={project.id}
        category={project.category}
        title={project.title}
        image={project.image}
        links={project.links}
      />

      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display line-clamp-2 text-xl font-semibold tracking-tight text-white sm:text-2xl">
          {project.title}
        </h3>
        <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-neutral-300">
          {project.description}
        </p>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {visibleTags.map((tag) => (
            <span
              key={tag.id || tag.name}
              className="rounded-md border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[11px] text-sand"
            >
              {tag.name}
            </span>
          ))}
        </div>
        {isActive && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onOpen(project);
            }}
            className="mt-auto inline-flex cursor-pointer items-center gap-2 pt-4 font-mono text-xs uppercase tracking-wider text-white transition hover:text-aqua"
          >
            <span>View details</span>
            <img src="/assets/arrow-right.svg" className="size-4" alt="" />
          </button>
        )}
      </div>
    </motion.article>
  );
};

export default Project;
