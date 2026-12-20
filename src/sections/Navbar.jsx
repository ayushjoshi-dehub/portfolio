import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";

const LINKS = [
  { label: "Work", id: "work" },
  { label: "Services", id: "services" },
  { label: "About", id: "about" },
  { label: "Experience", id: "experience" },
  { label: "Contact", id: "contact" },
  { label: "Explorable space portfolio", id: "explore" },
];

function Navigation({ onLinkClick, activeSection }) {
  return (
    <ul className="relative z-20 flex flex-col items-center justify-center gap-2 lg:flex-row lg:gap-1">
      {LINKS.map(({ label, id }) => {
        const isExplore = id === "explore";
        const isActive = !isExplore && (
          activeSection === id ||
          (id === "experience" && activeSection === "education")
        );
        return (
          <li
            key={id}
            className="nav-li relative list-none rounded-full px-3.5 py-1.5"
          >
            {isActive && (
              <motion.div
                layoutId="activeNavigationPill"
                className="absolute inset-0 rounded-full border border-aqua/30 bg-aqua/10"
                transition={{ type: "spring", stiffness: 380, damping: 30 }}
              />
            )}
            <a
              className={`nav-link relative z-10 block rounded-full text-center text-sm font-medium transition-colors ${
                isExplore
                  ? "border border-aqua/50 bg-aqua/10 px-4 py-1.5 text-aqua hover:border-aqua hover:bg-aqua/20 hover:text-white"
                  : `px-1 ${isActive ? "text-white" : "text-neutral-400 hover:text-white"}`
              }`}
              href={isExplore ? "/Explorable%20space%20portfolio.html" : `#${id}`}
              target={isExplore ? "_blank" : undefined}
              rel={isExplore ? "noopener noreferrer" : undefined}
              onClick={onLinkClick}
              aria-current={isActive ? "location" : undefined}
              aria-label={
                isExplore ? "Explore my portfolio as a space game" : undefined
              }
            >
              {label}
            </a>
          </li>
        );
      })}
    </ul>
  );
}

const Navbar = ({ activeSection = "home" }) => {
  const [isOpen, setIsOpen] = useState(false);

  const closeMenu = () => setIsOpen(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 w-full border-b border-white/[0.06] bg-primary/80 backdrop-blur-xl">
      <div className="mx-auto max-w-7xl px-6">
        <div className="flex h-16 items-center justify-between gap-4">
          <a
            href="#home"
            className="group flex items-center gap-3"
            onClick={closeMenu}
          >
            <img
              src="/assets/profile.webp"
              alt="Ayush Joshi"
              width="36"
              height="36"
              className="size-9 rounded-full border-2 border-aqua object-cover transition group-hover:border-white"
            />
            <span className="font-display text-lg font-bold tracking-tight text-white transition group-hover:text-aqua">
              Ayush Joshi
            </span>
          </a>

          <nav aria-label="Primary navigation" className="hidden lg:flex">
            <Navigation activeSection={activeSection} />
          </nav>

          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            className="flex cursor-pointer rounded-lg p-2 text-neutral-400 transition hover:bg-white/5 hover:text-white lg:hidden"
            aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
          >
            <img
              src={isOpen ? "/assets/close.svg" : "/assets/menu.svg"}
              className="size-6"
              alt=""
            />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-navigation"
            className="absolute left-0 top-full w-full origin-top overflow-hidden border-b border-white/10 bg-primary/95 backdrop-blur-xl lg:hidden"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
          >
            <nav aria-label="Mobile navigation" className="px-6 py-6">
              <Navigation
                onLinkClick={closeMenu}
                activeSection={activeSection}
              />
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
