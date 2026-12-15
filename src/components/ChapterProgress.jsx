const CHAPTERS = [
  { id: "home", num: "00", label: "Intro" },
  { id: "work", num: "01", label: "Work" },
  { id: "services", num: "02", label: "Services" },
  { id: "about", num: "03", label: "About" },
  { id: "experience", num: "04", label: "Timeline" },
  { id: "contact", num: "05", label: "Contact" },
];

const ChapterProgress = ({ activeSection = "home", progress = 0 }) => {
  const current =
    CHAPTERS.find((chapter) => chapter.id === activeSection) || CHAPTERS[0];
  const displayIndex = current.num === "00" ? "01" : current.num;

  return (
    <aside
      aria-label="Reading progress"
      className="pointer-events-none fixed bottom-5 left-5 z-40 hidden items-center gap-3 rounded-full border border-white/10 bg-obsidian/85 px-3.5 py-2 font-mono text-[11px] text-neutral-300 shadow-lg backdrop-blur-md md:flex"
    >
      <span className="text-amber">{displayIndex}</span>
      <span className="text-white/25">/</span>
      <span className="text-neutral-500">05</span>
      <span className="h-3 w-px bg-white/10" />
      <span className="uppercase tracking-wider text-neutral-300">
        {current.label}
      </span>
      <div className="h-1 w-14 overflow-hidden rounded-full bg-white/10">
        <div
          className="h-full origin-left bg-aqua transition-transform duration-150"
          style={{ transform: `scaleX(${Math.min(1, Math.max(0, progress))})` }}
        />
      </div>
    </aside>
  );
};

export default ChapterProgress;
