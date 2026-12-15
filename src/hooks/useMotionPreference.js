import { useEffect, useState, useCallback } from "react";

const LITE_STORAGE_KEY = "portfolio-lite-mode";

const getInitialLiteMode = () => {
  if (typeof window === "undefined") return false;
  const params = new URLSearchParams(window.location.search);
  if (params.get("lite") === "1") return true;
  if (params.get("lite") === "0") return false;
  return window.localStorage.getItem(LITE_STORAGE_KEY) === "true";
};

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
  const [isLite, setIsLite] = useState(getInitialLiteMode);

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

  const toggleLiteMode = useCallback(() => {
    setIsLite((prev) => {
      const next = !prev;
      window.localStorage.setItem(LITE_STORAGE_KEY, String(next));
      const url = new URL(window.location.href);
      if (next) {
        url.searchParams.set("lite", "1");
      } else {
        url.searchParams.delete("lite");
      }
      window.history.replaceState({}, "", url.toString());
      return next;
    });
  }, []);

  const shouldAnimate = !prefersReducedMotion && !isLite;
  const enableHeavyEffects = shouldAnimate && !isMobile;
  // Disable WebGL fluid cursor on mobile, low-power devices, and reduced motion
  const enableFluidCursor = enableHeavyEffects && !isLowPower;

  return {
    prefersReducedMotion,
    isMobile,
    isLowPower,
    isLite,
    toggleLiteMode,
    shouldAnimate,
    enableHeavyEffects,
    enableFluidCursor,
  };
}
