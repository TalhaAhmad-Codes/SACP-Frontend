import { useEffect, useRef } from "react";
import { useInView } from "framer-motion";
import { CountUp } from "countup.js";

const AnimatedNumber = ({
  end,
  start = 0,
  decimals = 0,
  prefix = "",
  suffix = "",
  duration = 1.6, // Slower, smoother count-up
  delay = 0,      // Wait (in seconds) before starting
  separator = ",",
  resetKey = "",
  className = "",
}) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  useEffect(() => {
    if (!isInView) return;

    const el = ref.current;
    if (!el) return;

    const numericEnd =
      typeof end === "number"
        ? end
        : Number(String(end).replace(/[^0-9.-]+/g, ""));
    const safeEnd = Number.isFinite(numericEnd) ? numericEnd : 0;

    // Reset display to start value while waiting for delay
    el.textContent = `${prefix}${start}${suffix}`;

    const timer = setTimeout(() => {
      const counter = new CountUp(el, safeEnd, {
        startVal: start,
        decimalPlaces: decimals,
        duration,
        prefix,
        suffix,
        separator,
      });

      if (!counter.error) {
        counter.start();
      } else {
        el.textContent = `${prefix}${safeEnd.toFixed(decimals)}${suffix}`;
      }
    }, delay * 1000);

    return () => clearTimeout(timer);
  }, [
    isInView,
    end,
    start,
    decimals,
    prefix,
    suffix,
    duration,
    delay,
    separator,
    resetKey,
  ]);

  return (
    <span ref={ref} className={className}>
      {prefix}
      {start}
      {suffix}
    </span>
  );
};

export default AnimatedNumber;