import React from 'react';
import { useReducedMotion } from 'framer-motion';

function parseValue(input: string) {
  const match = input.trim().match(/^(.*?)([0-9]+(?:\.[0-9]+)?)\s*(.*)$/);
  if (!match) return { prefix: '', number: 0, suffix: input };
  const [, prefix, num, suffix] = match;
  return { prefix: prefix ?? '', number: parseFloat(num), suffix: suffix ?? '' };
}

export const CountUp: React.FC<{ value: string; durationMs?: number; className?: string }>
  = ({ value, durationMs = 1200, className }) => {
  const reduce = useReducedMotion();
  const ref = React.useRef<HTMLSpanElement>(null);
  const { prefix, number, suffix } = React.useMemo(() => parseValue(value), [value]);

  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Show final value immediately for reduced-motion users
    if (reduce) {
      el.textContent = value;
      return;
    }

    // Set initial display value
    el.textContent = `${prefix}0${suffix}`;

    let frame: number;
    let start: number | null = null;

    const runAnimation = () => {
      start = null;
      const step = (ts: number) => {
        if (start === null) start = ts;
        const p = Math.min(1, (ts - start) / durationMs);
        // Ease-out cubic
        const eased = 1 - Math.pow(1 - p, 3);
        const current = number * eased;
        el.textContent = `${prefix}${current.toFixed(Number.isInteger(number) ? 0 : 1)}${suffix}`;
        if (p < 1) {
          frame = requestAnimationFrame(step);
        }
      };
      frame = requestAnimationFrame(step);
    };

    // Only start animation when element enters viewport
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          runAnimation();
          observer.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [number, prefix, suffix, durationMs, reduce, value]);

  return <span ref={ref} className={className} aria-label={value}></span>;
};

export default CountUp;
