import { useState } from "react";
import { motion } from "motion/react";
import Project from "../components/Project";
import { myProjects } from "../constants";

const Projects = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const showProject = (index) => {
    setActiveIndex((index + myProjects.length) % myProjects.length);
  };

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

  return (
    <section className="c-space section-spacing" id="work">
      <div className="flex flex-wrap items-end justify-between gap-5">
        <div>
          <h2 className="text-heading">Selected Projects</h2>
          <p className="mt-3 text-neutral-400">
            A selection of my software, AI, and research work.
          </p>
        </div>
        <div className="flex gap-3">
          <button
            type="button"
            onClick={() => showProject(activeIndex - 1)}
            aria-label="Previous project"
            className="grid size-11 place-items-center rounded-full border border-white/15 transition hover:border-aqua hover:bg-white/5"
          >
            <img
              src="/assets/arrow-right.svg"
              alt=""
              className="size-5 rotate-180"
            />
          </button>
          <button
            type="button"
            onClick={() => showProject(activeIndex + 1)}
            aria-label="Next project"
            className="grid size-11 place-items-center rounded-full border border-white/15 transition hover:border-aqua hover:bg-white/5"
          >
            <img src="/assets/arrow-right.svg" alt="" className="size-5" />
          </button>
        </div>
      </div>
      <motion.div
        className="project-coverflow relative mx-auto mt-8 h-[35rem] w-full overflow-hidden"
        role="region"
        aria-label="Selected project carousel"
        tabIndex={0}
        onKeyDown={handleKeyDown}
        onPanEnd={handlePanEnd}
        style={{ touchAction: "pan-y" }}
      >
        {myProjects.map((project, index) => {
          const offset = index - activeIndex;
          const halfway = myProjects.length / 2;
          const distance =
            offset > halfway
              ? offset - myProjects.length
              : offset < -halfway
                ? offset + myProjects.length
                : offset;

          return (
            <Project
              key={project.id}
              {...project}
              distance={distance}
              total={myProjects.length}
              isActive={distance === 0}
              onSelect={() => showProject(index)}
            />
          );
        })}
      </motion.div>
      <div className="mt-2 flex items-center justify-between text-sm text-neutral-500">
        <p>Drag, swipe, or use the arrow keys to explore.</p>
        <p aria-live="polite">
          {String(activeIndex + 1).padStart(2, "0")} /{" "}
          {String(myProjects.length).padStart(2, "0")}
        </p>
      </div>
    </section>
  );
};

export default Projects;
