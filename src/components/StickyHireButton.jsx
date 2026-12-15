import MagneticButton from "./MagneticButton";

const StickyHireButton = ({ visible = false, enableMagnetic = true }) => {
  return (
    <div
      className={`fixed bottom-5 right-5 z-40 transition-[opacity,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        visible
          ? "pointer-events-auto translate-y-0 opacity-100"
          : "pointer-events-none translate-y-4 opacity-0"
      }`}
    >
      <MagneticButton
        as="a"
        href="#contact"
        disabled={!enableMagnetic}
        data-cursor="OPEN"
        aria-label="Hire me — jump to contact section"
        className="inline-flex items-center gap-2.5 rounded-full border border-aqua/50 bg-obsidian/90 px-4 py-2.5 font-mono text-xs font-medium uppercase tracking-wider text-white shadow-[0_12px_36px_rgba(0,0,0,0.5)] backdrop-blur-md hover:border-aqua hover:bg-aqua/15"
      >
        <span className="size-2 rounded-full bg-mint shadow-[0_0_8px_rgba(87,219,150,0.9)]" />
        <span>Hire me</span>
      </MagneticButton>
    </div>
  );
};

export default StickyHireButton;
