import { useState } from "react";
import { motion } from "motion/react";
import ProjectDetails from "./ProjectDetails";

const Project = ({
  id,
  category,
  title,
  description,
  subDescription,
  links,
  image,
  tags = [],
  distance,
  total,
  isActive,
  onSelect,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const distanceFromCenter = Math.abs(distance);
  const isHidden = distanceFromCenter > 2;
  const visibleTags = tags.slice(0, 3);

  return (
    <>
      <motion.article
        initial={false}
        animate={{
          x: distance * 190,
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
        className={`group absolute left-1/2 top-1/2 flex h-[31rem] w-[min(86vw,22rem)] flex-col overflow-hidden rounded-3xl border shadow-2xl ${
          isActive
            ? "border-aqua/70 bg-[#080c1b] shadow-[0_0_30px_rgba(51,194,204,0.2)]"
            : "border-white/10 bg-[#0b1020]"
        }`}
        role={isActive ? "group" : "button"}
        aria-roledescription="slide"
        aria-label={
          isActive
            ? `${title}, project ${id} of ${total}`
            : `Select ${title}, project ${id} of ${total}`
        }
        aria-hidden={isHidden || undefined}
        tabIndex={isHidden ? -1 : 0}
        onClick={() => {
          if (!isActive) onSelect();
        }}
        onKeyDown={(event) => {
          if (
            !isActive &&
            (event.key === "Enter" || event.key === " ")
          ) {
            event.preventDefault();
            onSelect();
          }
        }}
      >
        <div className="relative flex aspect-[16/10] shrink-0 items-center justify-center overflow-hidden bg-gradient-to-br from-indigo via-navy to-midnight">
          {image ? (
            <img
              src={image}
              alt={title}
              className="size-full object-cover transition duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="absolute inset-0 grid place-items-center bg-[radial-gradient(circle_at_50%_35%,rgba(51,194,204,0.22),transparent_55%)]">
              <span className="px-8 text-center text-3xl font-semibold text-white/85">
                {title}
              </span>
            </div>
          )}
          <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/80 to-transparent px-5 pb-4 pt-12">
            <span className="rounded-full border border-white/20 bg-black/75 px-3 py-1 text-xs text-white">
              {category}
            </span>
            <span className="font-mono text-sm text-white/70">
              {String(id).padStart(2, "0")}
            </span>
          </div>
        </div>

        <div className="flex flex-1 flex-col p-5">
          <h3 className="line-clamp-2 text-xl font-semibold text-white sm:text-2xl">
            {title}
          </h3>
          <p className="mt-2 line-clamp-3 text-base leading-6 text-neutral-300">
            {description}
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {visibleTags.map((tag) => (
              <span
                key={tag.id || tag.name}
                className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-sand"
              >
                {tag.name}
              </span>
            ))}
          </div>
          {isActive && (
            <button
              type="button"
              onClick={() => setIsOpen(true)}
              className="mt-auto inline-flex items-center gap-2 pt-4 text-sm font-medium text-white transition hover:text-aqua"
            >
              View details
              <img src="/assets/arrow-right.svg" className="size-4" alt="" />
            </button>
          )}
        </div>
      </motion.article>

      {isOpen && (
        <ProjectDetails
          title={title}
          description={description}
          subDescription={subDescription}
          image={image}
          tags={tags}
          links={links}
          closeModal={() => setIsOpen(false)} // Closes the modal
        />
      )}
    </>
  );
};

export default Project;