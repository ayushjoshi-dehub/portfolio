import { useEffect, useState } from "react";

const detectLowPowerDevice = () => {
  if (typeof navigator === "undefined") return false;
  const cores = navigator.hardwareConcurrency;
  const memory = navigator.deviceMemory;
  const saveData = navigator.connection?.saveData;
  return Boolean(
    saveData ||
      (typeof cores === "number" && cores <= 4) ||
      (typeof memory === "number" && memory <= 4)
  );
};

export function useMotionPreference() {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(prefers-reduced-motion: reduce)").matches
      : false
  );
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(max-width: 767px)").matches
      : false
  );
  const [isLowPower] = useState(detectLowPowerDevice);

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mobileQuery = window.matchMedia("(max-width: 767px)");

    const onMotionChange = (e) => setPrefersReducedMotion(e.matches);
    const onMobileChange = (e) => setIsMobile(e.matches);

    motionQuery.addEventListener("change", onMotionChange);
    mobileQuery.addEventListener("change", onMobileChange);
    return () => {
      motionQuery.removeEventListener("change", onMotionChange);
      mobileQuery.removeEventListener("change", onMobileChange);
    };
  }, []);

  const shouldAnimate = !prefersReducedMotion;
  const enableHeavyEffects = shouldAnimate && !isMobile;
  // Disable WebGL fluid cursor on mobile, low-power devices, and reduced motion
  const enableFluidCursor = enableHeavyEffects && !isLowPower;

  return {
    prefersReducedMotion,
    isMobile,
    isLowPower,
    shouldAnimate,
    enableHeavyEffects,
    enableFluidCursor,
  };
}
