import { useEffect, useRef, useState } from "react";

function formatNumber(
  value,
  { decimals = 0, separator = true, prefix = "", suffix = "" }
) {
  const safeNum = Number.isFinite(Number(value)) ? Number(value) : 0;
  const fixed = safeNum.toFixed(decimals);
  if (!separator) return `${prefix}${fixed}${suffix}`;

  const [intPart, decPart] = fixed.split(".");
  const formattedInt = intPart.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  return `${prefix}${decPart ? `${formattedInt}.${decPart}` : formattedInt}${suffix}`;
}

export function CountUpOnScroll({
  target = 0,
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
  const [animationState, setAnimationState] = useState(() => ({
    target,
    resetKey,
    startOnMount,
    displayValue: 0,
    triggered: Boolean(startOnMount),
  }));

  if (
    !Object.is(animationState.target, target) ||
    !Object.is(animationState.resetKey, resetKey) ||
    !Object.is(animationState.startOnMount, startOnMount)
  ) {
    setAnimationState({
      target,
      resetKey,
      startOnMount,
      displayValue: 0,
      triggered: Boolean(startOnMount),
    });
  }

  const displayValue = animationState.displayValue;
  const triggered = animationState.triggered;
  const ref = useRef(null);
  const rafRef = useRef(null);
  const timerRef = useRef(null);

  useEffect(() => {
    if (triggered) return;
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setAnimationState((current) => ({ ...current, triggered: true }));
          observer.disconnect();
        }
      },
      { threshold }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [triggered, threshold, resetKey]);

  useEffect(() => {
    if (!triggered) return;

    const endVal = Number(target) || 0;
    const delayMs = Math.max(0, Number(delay) || 0);
    const totalMs = Math.max(100, Number(duration) || 1000);

    const runAnimation = () => {
      let startTime = null;

      const tick = (timestamp) => {
        if (!startTime) startTime = timestamp;
        const elapsed = timestamp - startTime;
        const progress = Math.min(elapsed / totalMs, 1);
        const eased = 1 - Math.pow(1 - progress, 3);

        setAnimationState((current) => ({
          ...current,
          displayValue: eased * endVal,
        }));

        if (progress < 1) {
          rafRef.current = requestAnimationFrame(tick);
        } else {
          setAnimationState((current) => ({
            ...current,
            displayValue: endVal,
          }));
        }
      };

      rafRef.current = requestAnimationFrame(tick);
    };

    if (delayMs > 0) {
      timerRef.current = setTimeout(runAnimation, delayMs);
    } else {
      runAnimation();
    }

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [triggered, target, duration, delay, resetKey]);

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
  isLocked = false, // ⭐ YE ADD KIYA HAI
}) {
  const [visibilityState, setVisibilityState] = useState(() => ({
    isLocked,
    visible: false,
  }));

  if (visibilityState.isLocked !== isLocked) {
    setVisibilityState({ isLocked, visible: false });
  }

  const visible = visibilityState.visible;
  const containerRef = useRef(null);

  useEffect(() => {
    // ⭐ Gate band hai to observe hi mat karo, chhupa raho
    if (isLocked) {
      return;
    }

    const node = containerRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisibilityState((current) => ({ ...current, visible: true }));
          observer.disconnect();
        }
      },
      { threshold }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold, isLocked]); // ⭐ isLocked change hone pe dobara check karo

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