import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

// Unified motion tokens shared across GSAP, Motion, and CSS transitions
export const MOTION_EASE = [0.22, 1, 0.36, 1];
export const MOTION_EASE_CSS = "cubic-bezier(0.22, 1, 0.36, 1)";
export const GSAP_EASE = "power3.out";

export const DURATION = {
  hover: 0.25,
  reveal: 0.75,
  page: 0.45,
};

export const VIEWPORT_CONFIG = {
  once: true,
  amount: 0.2,
};

export { gsap, ScrollTrigger };
