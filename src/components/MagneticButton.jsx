import { useRef } from "react";

const MagneticButton = ({
  as: Component = "button",
  children,
  className = "",
  strength = 0.28,
  disabled = false,
  ...props
}) => {
  const ref = useRef(null);

  const handleMouseMove = (e) => {
    if (disabled || !ref.current) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * strength;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * strength;
    ref.current.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
  };

  const handleMouseLeave = () => {
    if (!ref.current) return;
    ref.current.style.transform = "translate3d(0px, 0px, 0)";
  };

  return (
    <Component
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`transition-transform duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
};

export default MagneticButton;
