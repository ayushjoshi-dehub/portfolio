import { createPortal } from "react-dom";
import { motion } from "motion/react";

const ProjectDetails = ({
  title,
  description,
  subDescription = [],
  image,
  tags = [],
  links = [],
  closeModal,
}) => {
  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/60 p-4 backdrop-blur-sm"
      onClick={closeModal}
    >
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-label={`${title} project details`}
        className="relative my-auto max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-white/10 bg-gradient-to-l from-midnight to-navy shadow-sm"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        onClick={(event) => event.stopPropagation()}
      >
        <button
          onClick={closeModal}
          className="absolute right-4 top-4 z-10 rounded-full bg-black/60 p-2 transition hover:bg-black"
          aria-label="Close modal"
        >
          <img src="/assets/close.svg" className="size-6" alt="" />
        </button>

        {image ? (
          <img
            src={image}
            alt={title}
            className="max-h-72 w-full rounded-t-2xl object-cover"
          />
        ) : (
          <div className="grid min-h-48 place-items-center rounded-t-2xl bg-[radial-gradient(circle_at_50%_35%,rgba(51,194,204,0.22),transparent_55%),linear-gradient(135deg,#1f1e39,#06091f)] px-8 pt-10 text-center text-3xl font-semibold text-white/85">
            {title}
          </div>
        )}

        <div className="p-5 sm:p-7">
          <h2 className="mb-2 text-2xl font-bold text-white">{title}</h2>
          <p className="mb-4 text-neutral-400">{description}</p>
          {subDescription.map((subDesc, index) => (
            <p key={index} className="mb-3 text-neutral-400">
              {subDesc}
            </p>
          ))}

          <div className="mt-6 flex flex-wrap gap-2">
            {tags.map((tag) => (
              <span
                key={tag.id || tag.name}
                className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-sm text-sand"
              >
                {tag.name}
              </span>
            ))}
          </div>

          {links.length > 0 && (
            <div className="mt-6 flex flex-wrap gap-3">
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 px-4 py-2 text-sm font-medium text-white transition hover:border-aqua hover:text-aqua"
                >
                  {link.label}
                  <img
                    src="/assets/arrow-up.svg"
                    className="size-4"
                    alt=""
                  />
                </a>
              ))}
            </div>
          )}
        </div>
      </motion.div>
    </div>,
    document.body
  );
};

export default ProjectDetails;