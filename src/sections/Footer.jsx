import { mySocials, SITE_META } from "../constants";

const Footer = () => {
  return (
    <footer className="c-space flex flex-wrap items-center justify-between gap-5 pb-8 pt-4 text-xs text-neutral-400">
      <div className="mb-2 h-px w-full bg-linear-to-r from-transparent via-white/15 to-transparent" />

      <p className="font-mono text-xs text-neutral-500">
        © 2026 {SITE_META.name}. All rights reserved.
      </p>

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
