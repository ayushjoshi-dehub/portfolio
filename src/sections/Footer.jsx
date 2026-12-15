import { mySocials, SITE_META } from "../constants";

const Footer = ({ isLite = false, onToggleLite }) => {
  return (
    <footer className="c-space flex flex-wrap items-center justify-between gap-5 pb-8 pt-4 text-xs text-neutral-400">
      <div className="mb-2 h-px w-full bg-linear-to-r from-transparent via-white/15 to-transparent" />

      <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-neutral-500">
        <span>© 2026 {SITE_META.name}</span>
        <span className="text-white/20">/</span>
        <button
          type="button"
          onClick={onToggleLite}
          className="cursor-pointer underline decoration-white/20 underline-offset-4 transition hover:text-aqua"
        >
          {isLite ? "Full motion version" : "Lite version (slow connections)"}
        </button>
      </div>

      <div className="flex gap-2.5">
        {mySocials.map((social) => (
          <a
            href={social.href}
            key={social.name}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={social.name}
            className="grid size-9 place-items-center rounded-full border border-white/10 bg-obsidian transition hover:-translate-y-0.5 hover:border-aqua/50"
          >
            <img
              src={social.icon}
              loading="lazy"
              className="size-4"
              alt={social.name}
            />
          </a>
        ))}
      </div>

      <p className="font-mono text-xs text-neutral-500">
        {SITE_META.availability}
      </p>
    </footer>
  );
};

export default Footer;
