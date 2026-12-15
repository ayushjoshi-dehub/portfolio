import { useEffect, useRef, useState } from "react";

const CustomCursor = ({ enabled = true }) => {
  const cursorRef = useRef(null);
  const [label, setLabel] = useState("");
  const [active, setActive] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!enabled || typeof window === "undefined") return;
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    if (!isFinePointer) return;

    const pos = { x: -100, y: -100, tx: -100, ty: -100 };
    let rafId;

    const render = () => {
      pos.x += (pos.tx - pos.x) * 0.22;
      pos.y += (pos.ty - pos.y) * 0.22;
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
      }
      rafId = requestAnimationFrame(render);
    };

    const onPointerMove = (e) => {
      pos.tx = e.clientX;
      pos.ty = e.clientY;
      setVisible(true);

      const target = e.target.closest("[data-cursor]");
      if (target) {
        setLabel(target.getAttribute("data-cursor") || "");
        setActive(true);
      } else {
        const interactive = e.target.closest("a, button");
        setLabel("");
        setActive(Boolean(interactive));
      }
    };

    const onPointerLeave = () => setVisible(false);

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("mouseleave", onPointerLeave);
    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("mouseleave", onPointerLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className={`pointer-events-none fixed left-0 top-0 z-[80] hidden -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border transition-[width,height,opacity,background-color,border-color] duration-200 md:flex ${
        visible ? "opacity-100" : "opacity-0"
      } ${
        label
          ? "h-16 w-16 border-aqua/80 bg-aqua/20 backdrop-blur-md"
          : active
            ? "h-9 w-9 border-white/60 bg-white/10"
            : "h-4 w-4 border-aqua/70 bg-aqua/20"
      }`}
    >
      {label && (
        <span className="font-mono text-[10px] font-semibold uppercase tracking-widest text-white">
          {label}
        </span>
      )}
    </div>
  );
};

export default CustomCursor;
