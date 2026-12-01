import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";

const links = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Projects", id: "work" },
  { label: "Experience", id: "experience" },
  { label: "Education", id: "education" },
  { label: "Contact", id: "contact" },
];

function Navigation({ onLinkClick, activeSection }) {
  return (
    <ul className="relative z-20 flex flex-col items-center justify-center gap-2 lg:flex-row lg:gap-1">
      {links.map(({ label, id }) => {
        const isActive = activeSection === id;
        return (
          <li key={id} className="nav-li relative list-none rounded-full px-3 py-2">
            {isActive && (
              <motion.div
                layoutId="activeNavigationPill"
                className="absolute inset-0 rounded-full bg-aqua/10"
                transition={{ type: "spring", stiffness: 380, damping: 30 }}
              />
            )}
            <motion.a
              className="nav-link relative z-10 block rounded-full px-1 text-center text-base font-medium outline-none transition-colors focus-visible:ring-2 focus-visible:ring-aqua"
              href={`#${id}`}
              onClick={onLinkClick}
              aria-current={isActive ? "location" : undefined}
              animate={{ color: isActive ? "#33c2cc" : "#a3a3a3" }}
              whileHover={{ y: -1 }}
              transition={{ type: "spring", stiffness: 400, damping: 24 }}
            >
              {label}
            </motion.a>
          </li>
        );
      })}
    </ul>
  );
}

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [hidden, setHidden] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);

  const closeMenu = () => setIsOpen(false);

  // 1. Scroll Spy Logic: Detects what section is currently visible on screen
  useEffect(() => {
    const sections = links.map(({ id }) => id);

    const handleScrollSpy = () => {
      const scrollPosition = window.scrollY + 200; // Offset for navbar height

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScrollSpy);
    return () => window.removeEventListener("scroll", handleScrollSpy);
  }, []);

  useEffect(() => {
    const handleScrollDirection = () => {
      if (isOpen) return;

      if (window.scrollY > lastScrollY && window.scrollY > 80) {
        setHidden(true);
      } else {
        setHidden(false);
      }
      setLastScrollY(window.scrollY);
    };

    window.addEventListener("scroll", handleScrollDirection);
    return () => window.removeEventListener("scroll", handleScrollDirection);
  }, [lastScrollY, isOpen]);

  return (
    <motion.header
      variants={{
        visible: { y: 0 },
        hidden: { y: "-100%" },
      }}
      animate={hidden ? "hidden" : "visible"}
      transition={{ duration: 0.3, ease: "easeInOut" }}
      className="fixed inset-x-0 top-0 z-50 w-full border-b border-white/5 bg-primary/75 backdrop-blur-xl"
    >
      <div className="mx-auto px-6 max-w-7xl">
        <div className="flex items-center justify-between h-16">
          
          <a
            href="#home"
            className="group flex items-center gap-3"
            onClick={closeMenu}
          >
            <img
              src="/assets/profile.jpg"
              alt=""
              className="size-9 rounded-full border-2 border-aqua object-cover transition group-hover:border-white"
            />
            <span className="text-lg font-bold text-white transition group-hover:text-aqua">
              Ayush Joshi
            </span>
          </a>

          <motion.button
            onClick={() => setIsOpen(!isOpen)}
            whileTap={{ scale: 0.9 }}
            className="flex cursor-pointer rounded-lg p-2 text-neutral-400 transition hover:bg-white/5 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-aqua lg:hidden"
            aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
          >
            <img
              src={isOpen ? "/assets/close.svg" : "/assets/menu.svg"}
              className="size-6"
              alt=""
            />
          </motion.button>

          <nav aria-label="Primary navigation" className="hidden lg:flex">
            <Navigation activeSection={activeSection} />
          </nav>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-navigation"
            className="absolute left-0 top-full w-full origin-top overflow-hidden border-b border-white/5 bg-primary/95 backdrop-blur-xl lg:hidden"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
          >
            <nav aria-label="Primary navigation" className="px-6 py-6">
              <Navigation onLinkClick={closeMenu} activeSection={activeSection} />
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Navbar;