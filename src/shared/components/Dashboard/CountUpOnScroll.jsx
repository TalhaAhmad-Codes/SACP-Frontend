// src/shared/components/Dashboard/CountUpOnScroll.jsx
// REMEMBER: Is file ka UI scroll se juda hai - isLocked / opacity mat badalna
// Agar ye tootegi to neeche wale saare graphs scroll pe gayab ho jayenge

import { useEffect, useRef, useState } from "react";

function formatNumber(
  value,
  { decimals = 0, separator = true, prefix = "", suffix = "" },
) {
  const safeNum = Number.isFinite(Number(value)) ? Number(value) : 0;
  const safeDecimals = Math.min(100, Math.max(0, Number(decimals) || 0));
  const fixed = safeNum.toFixed(safeDecimals);
  if (!separator) return `${prefix}${fixed}${suffix}`;
  const [intPart, decPart] = fixed.split(".");
  const formattedInt = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  return `${prefix}${decPart ? `${formattedInt}.${decPart}` : formattedInt}${suffix}`;
}

export function CountUpOnScroll({
  target = 0,
  value, // Alias - agar kahi value pass ho to bhi chale, UI nahi badlega
  duration = 1200,
  delay = 0,
  decimals = 0,
  separator = true,
  prefix = "",
  suffix = "",
  startOnMount = false,
  threshold = 0.15,
  resetKey = "",
  className = "",
}) {
  const finalTarget = value ?? target;
  const animationKey = `${String(resetKey)}:${String(finalTarget)}:${Boolean(startOnMount)}`;

  return (
    <CountUpOnScrollContent
      key={animationKey}
      finalTarget={finalTarget}
      duration={duration}
      delay={delay}
      decimals={decimals}
      separator={separator}
      prefix={prefix}
      suffix={suffix}
      startOnMount={startOnMount}
      threshold={threshold}
      className={className}
    />
  );
}

function CountUpOnScrollContent({
  finalTarget,
  duration,
  delay,
  decimals,
  separator,
  prefix,
  suffix,
  startOnMount,
  threshold,
  className,
}) {
  const [displayValue, setDisplayValue] = useState(0);
  const [triggered, setTriggered] = useState(Boolean(startOnMount));
  const ref = useRef(null);
  const rafRef = useRef(null);
  const timerRef = useRef(null);

  useEffect(() => {
    if (triggered) return;
    const node = ref.current;
    if (!node) return;
    if (typeof IntersectionObserver === "undefined") {
      const fallbackRaf = requestAnimationFrame(() => setTriggered(true));
      return () => cancelAnimationFrame(fallbackRaf);
    }
    const safeThreshold = Math.min(1, Math.max(0, Number(threshold) || 0));
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTriggered(true);
          observer.disconnect();
        }
      },
      { threshold: safeThreshold },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [triggered, threshold]);

  useEffect(() => {
    if (!triggered) return;
    const endVal = Number(finalTarget) || 0;
    const delayMs = Math.max(0, Number(delay) || 0);
    const totalMs = Math.max(100, Number(duration) || 1000);
    const reduceMotion =
      typeof window !== "undefined" &&
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const runAnimation = () => {
      if (reduceMotion) {
        setDisplayValue(endVal);
        return;
      }
      let startTime = null;
      const tick = (timestamp) => {
        if (!startTime) startTime = timestamp;
        const elapsed = timestamp - startTime;
        const progress = Math.min(elapsed / totalMs, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setDisplayValue(eased * endVal);
        if (progress < 1) {
          rafRef.current = requestAnimationFrame(tick);
        } else {
          setDisplayValue(endVal);
        }
      };
      rafRef.current = requestAnimationFrame(tick);
    };

    if (delayMs > 0) timerRef.current = setTimeout(runAnimation, delayMs);
    else runAnimation();

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = null;
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    };
  }, [triggered, finalTarget, duration, delay]);

  return (
    <span ref={ref} className={className}>
      {formatNumber(displayValue, { decimals, separator, prefix, suffix })}
    </span>
  );
}

export function ScrollRevealCard({
  children,
  threshold = 0.15,
  delayMs = 0,
  className = "",
  isLocked = false,
}) {
  return (
    <ScrollRevealCardContent
      key={isLocked ? "locked" : "unlocked"}
      threshold={threshold}
      delayMs={delayMs}
      className={className}
      isLocked={isLocked}
    >
      {children}
    </ScrollRevealCardContent>
  );
}

function ScrollRevealCardContent({
  children,
  threshold,
  delayMs,
  className,
  isLocked,
}) {
  const [visible, setVisible] = useState(false);
  const containerRef = useRef(null);

  // Jab lock khule tabhi observe karo - YEHI WALI LINE PICHLI BAAR HATA DI THI, ISLIYE UI GAYAB HUA THA
  useEffect(() => {
    if (isLocked) return;
    const node = containerRef.current;
    if (!node) return;
    if (typeof IntersectionObserver === "undefined") {
      const fallbackRaf = requestAnimationFrame(() => setVisible(true));
      return () => cancelAnimationFrame(fallbackRaf);
    }
    const safeThreshold = Math.min(1, Math.max(0, Number(threshold) || 0));
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: safeThreshold },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold, isLocked]);

  return (
    <div
      ref={containerRef}
      style={{ transitionDelay: `${delayMs}ms` }}
      className={`transition-all duration-700 ease-out ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
      } ${className}`}
    >
      {children}
    </div>
  );
}

export default CountUpOnScroll;
