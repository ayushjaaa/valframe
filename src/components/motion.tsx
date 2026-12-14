"use client";

import {
  createElement,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ElementType,
  type ReactNode,
} from "react";

/** Flips to true the first time the element scrolls into view. */
function useInView<T extends Element>(threshold = 0.2) {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold, rootMargin: "0px 0px -8% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);

  return [ref, inView] as const;
}

type RevealProps = {
  as?: ElementType;
  variant?: "up" | "fade" | "clip" | "left" | "right" | "zoom" | "line" | "blur";
  delay?: number;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
  [key: string]: unknown;
};

/** Fades / slides / wipes its children in when scrolled into view. */
export function Reveal({
  as = "div",
  variant = "up",
  delay = 0,
  className = "",
  style,
  children,
  ...rest
}: RevealProps) {
  const [ref, inView] = useInView<HTMLElement>(0.15);
  return createElement(
    as,
    {
      ...rest,
      ref,
      className: `rv rv-${variant} ${inView ? "in" : ""} ${className}`,
      style: { ...style, "--d": `${delay}ms` } as CSSProperties,
    },
    children,
  );
}

type Part = string | { text: string; className?: string };

/**
 * Masked text reveal: every word (or letter) slides up from behind its own
 * clipping box, staggered.
 */
export function TextReveal({
  as = "h2",
  parts,
  by = "word",
  stagger = 55,
  delay = 0,
  className = "",
  style,
  lead,
}: {
  as?: ElementType;
  /** Non-animated content placed before the first word (e.g. a spacer). */
  lead?: ReactNode;
  parts: Part | Part[];
  by?: "word" | "char";
  stagger?: number;
  delay?: number;
  className?: string;
  style?: CSSProperties;
}) {
  const [ref, inView] = useInView<HTMLElement>(0.3);
  const list = (Array.isArray(parts) ? parts : [parts]).map((p) =>
    typeof p === "string" ? { text: p, className: "" } : p,
  );
  const label = list.map((p) => p.text).join(" ");

  let i = 0;
  const pieces: ReactNode[] = [];
  list.forEach((p, pi) => {
    const tokens = by === "char" ? Array.from(p.text) : p.text.split(" ");
    tokens.forEach((t, ti) => {
      const idx = i++;
      pieces.push(
        <span key={`${pi}-${ti}`} className={`tw ${p.className ?? ""}`} aria-hidden>
          <span style={{ "--i": idx } as CSSProperties}>{t === " " ? "\u00A0" : t}</span>
        </span>,
      );
      if (by === "word" && (ti < tokens.length - 1 || pi < list.length - 1)) {
        pieces.push(" ");
      }
    });
  });

  return createElement(
    as,
    {
      ref,
      "aria-label": label,
      className: `tr ${inView ? "in" : ""} ${className}`,
      style: { ...style, "--d": `${delay}ms`, "--st": `${stagger}ms` } as CSSProperties,
    },
    lead,
    ...pieces,
  );
}

/** Counts up from 0 to the number in `value` (keeps any suffix like "+"). */
export function CountUp({ value, duration = 1600 }: { value: string; duration?: number }) {
  const [ref, inView] = useInView<HTMLSpanElement>(0.5);
  const match = value.match(/^(\d+(?:\.\d+)?)(.*)$/);
  const target = match ? parseFloat(match[1]) : 0;
  const suffix = match ? match[2] : value;
  const [n, setN] = useState(0);

  useEffect(() => {
    if (!inView || !match) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const total = reduced ? 1 : duration;
    const start = Date.now();
    const id = window.setInterval(() => {
      const t = Math.min(1, (Date.now() - start) / total);
      setN(Math.round(target * (1 - Math.pow(1 - t, 3))));
      if (t >= 1) window.clearInterval(id);
    }, 16);
    return () => window.clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, target, duration]);

  return (
    <span ref={ref} aria-label={value}>
      {match ? n : ""}
      {suffix}
    </span>
  );
}
