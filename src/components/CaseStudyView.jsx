import { useEffect } from "react";
import { createPortal } from "react-dom";
import { motion } from "motion/react";
import { DURATION, MOTION_EASE } from "../lib/motion";

const CaseStudyView = ({
  project,
  nextProject,
  onSelectProject,
  onClose,
}) => {
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose]);

  if (!project) return null;

  const sections = [
    { label: "01 / Problem", body: project.problem },
    { label: "02 / Process", body: project.process },
    { label: "03 / Solution", body: project.solution },
    { label: "04 / Result", body: project.result },
  ].filter((item) => Boolean(item.body));

  return createPortal(
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25, ease: MOTION_EASE }}
      className="fixed inset-0 z-[70] overflow-y-auto bg-primary/95 backdrop-blur-xl"
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} case study`}
    >
      <motion.article
        key={project.id}
        layoutId={`project-card-${project.id}`}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 12 }}
        transition={{ duration: DURATION.page, ease: MOTION_EASE }}
        className="mx-auto max-w-4xl px-5 py-8 sm:px-10 sm:py-12"
      >
        {/* Top bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/15 bg-midnight px-4 py-2 font-mono text-xs uppercase tracking-wider text-neutral-200 transition hover:border-aqua hover:text-white"
          >
            <img
              src="/assets/arrow-right.svg"
              alt=""
              className="size-3.5 rotate-180"
            />
            <span>Back to work</span>
          </button>

          <div className="font-mono text-xs uppercase tracking-[0.18em] text-neutral-400">
            <span className="text-amber">
              {String(project.id).padStart(2, "0")}
            </span>{" "}
            / {project.category}
          </div>
        </div>

        {/* Title & Role */}
        <header className="mt-8">
          <h1 className="font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
            {project.title}
          </h1>
          <p className="mt-3 text-base leading-relaxed text-neutral-300 sm:text-lg">
            {project.description}
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-2.5">
            {project.role && (
              <span className="rounded-full border border-amber/35 bg-amber/10 px-3.5 py-1 font-mono text-xs text-amber">
                My role: {project.role}
              </span>
            )}
            {(project.tags || []).map((tag) => (
              <span
                key={tag.id || tag.name}
                className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-xs text-neutral-300"
              >
                {tag.name}
              </span>
            ))}
          </div>
        </header>

        {/* Shared-element hero image */}
        <motion.div
          layoutId={`project-media-${project.id}`}
          className="mt-8 overflow-hidden rounded-2xl border border-white/10 bg-midnight"
        >
          <img
            src={project.image}
            alt={`${project.title} screenshot`}
            width="1200"
            height="750"
            className="max-h-[26rem] w-full object-cover"
          />
        </motion.div>

        {/* Problem -> Process -> Solution -> Result */}
        {sections.length > 0 && (
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
            {sections.map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-white/[0.08] bg-midnight/80 p-6"
              >
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-aqua">
                  {item.label}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-neutral-300 sm:text-base">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        )}

        {project.subDescription?.length > 0 && (
          <div className="mt-6 rounded-2xl border border-white/[0.08] bg-white/[0.02] p-6">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-neutral-400">
              Engineering Notes
            </p>
            <ul className="mt-3 space-y-2">
              {project.subDescription.map((note, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-neutral-300"
                >
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-amber" />
                  <span>{note}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <footer className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
          <div className="flex flex-wrap gap-3">
            {(project.links || []).map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-aqua/50 bg-aqua/10 px-5 py-2.5 font-mono text-xs uppercase tracking-wider text-white transition hover:bg-aqua hover:text-primary"
              >
                <span>{link.label}</span>
                <img src="/assets/arrow-up.svg" alt="" className="size-3.5" />
              </a>
            ))}
          </div>

          {nextProject && (
            <button
              type="button"
              onClick={() => onSelectProject(nextProject)}
              className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/15 bg-midnight px-5 py-2.5 font-mono text-xs uppercase tracking-wider text-neutral-200 transition hover:border-amber hover:text-white"
            >
              <span>Next: {nextProject.title}</span>
              <img src="/assets/arrow-right.svg" alt="" className="size-3.5" />
            </button>
          )}
        </footer>
      </motion.article>
    </motion.div>,
    document.body
  );
};

export default CaseStudyView;
