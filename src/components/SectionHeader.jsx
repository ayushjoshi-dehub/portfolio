/**
 * Editorial numbered chapter header inspired by ysuriadesign.co's
 * structured dark portfolio hierarchy.
 */
const SectionHeader = ({ index, eyebrow, title, subtitle, action }) => {
  return (
    <div className="flex flex-wrap items-end justify-between gap-6 border-b border-white/[0.08] pb-6">
      <div className="max-w-2xl">
        <div className="section-eyebrow">
          <span className="inline-block size-1.5 rounded-full bg-amber shadow-[0_0_8px_rgba(240,179,92,0.8)]" />
          <span className="text-amber/90">{index}</span>
          <span className="text-white/20">/</span>
          <span>{eyebrow}</span>
        </div>
        <h2 className="text-heading">{title}</h2>
        {subtitle && (
          <p className="mt-3 text-sm leading-relaxed text-neutral-400 md:text-base">
            {subtitle}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
};

export default SectionHeader;
