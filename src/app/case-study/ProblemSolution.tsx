"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./ProblemSolution.module.css";

const markers = [
  { number: "01", x: 413, y: 510 },
  { number: "02", x: 989, y: 276 },
  { number: "03", x: 989, y: 748 },
];

export default function ProblemSolution() {
  const trackRef = useRef<HTMLDivElement>(null);
  const redPathRef = useRef<SVGPathElement>(null);
  const greenTopRef = useRef<SVGPathElement>(null);
  const greenBottomRef = useRef<SVGPathElement>(null);
  const problemRef = useRef<HTMLDivElement>(null);
  const structureRef = useRef<HTMLDivElement>(null);
  const identityRef = useRef<HTMLDivElement>(null);
  const [pinned, setPinned] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduced) setPinned(true);
  }, []);

  useEffect(() => {
    if (!pinned) return;
    const track = trackRef.current;
    const pathEls = [redPathRef.current, greenTopRef.current, greenBottomRef.current];
    const textEls = [problemRef.current, structureRef.current, identityRef.current];
    if (!track || pathEls.some((p) => !p) || textEls.some((t) => !t)) return;

    const lengths = pathEls.map((p) => p!.getTotalLength());
    pathEls.forEach((p, i) => {
      p!.style.strokeDasharray = `${lengths[i]}`;
      p!.style.strokeDashoffset = `${lengths[i]}`;
    });
    textEls.forEach((t) => {
      t!.style.opacity = "0";
      t!.style.transition = "opacity 0.5s ease, transform 0.5s ease";
      t!.style.transform = "translateY(8px)";
    });

    let raf = 0;
    const PHASE = 1 / 3;

    const update = () => {
      const rect = track.getBoundingClientRect();
      const vh = window.innerHeight;
      const scrollable = rect.height - vh;
      const p = scrollable <= 0 ? 1 : Math.min(1, Math.max(0, -rect.top / scrollable));

      pathEls.forEach((pathEl, i) => {
        const start = i * PHASE;
        const local = Math.min(1, Math.max(0, (p - start) / PHASE));
        pathEl!.style.strokeDashoffset = `${lengths[i] * (1 - local)}`;
      });

      textEls.forEach((t, i) => {
        const start = i * PHASE;
        const local = Math.min(1, Math.max(0, (p - start) / PHASE));
        const visible = local > 0.12;
        t!.style.opacity = visible ? "1" : "0";
        t!.style.transform = visible ? "translateY(0)" : "translateY(8px)";
      });
    };

    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [pinned]);

  const canvas = (
    <div className={styles.canvas}>
      {/* Section Heading */}
      <h2 id="problem-solution-heading" className={styles.sectionHeading}>
        Problem &amp; Solution
      </h2>

      {/* Circular Diagram */}
      <div className={styles.diagram}>
        <svg
          viewBox="0 0 1552 981"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className={styles.svg}
          aria-hidden="true"
        >
          {/* Background Glow */}
          <defs>
            <radialGradient
              id="problem-solution-glow"
              gradientUnits="userSpaceOnUse"
              cx="750"
              cy="510"
              r="550"
            >
              <stop offset="0%" stopColor="#06231A" stopOpacity="0.75" />
              <stop offset="65%" stopColor="#03110C" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#030303" stopOpacity="0" />
            </radialGradient>
          </defs>

          <rect width="1552" height="981" fill="url(#problem-solution-glow)" />

          {/* Decorative Dashed Circles */}
          {[233, 407, 663].map((radius) => (
            <circle
              key={radius}
              cx="750"
              cy="510"
              r={radius}
              stroke="#303733"
              strokeWidth="1.4"
              strokeDasharray="6 7"
              opacity="0.65"
            />
          ))}

          {/* Red Problem Arc — Left Half */}
          <path
            ref={redPathRef}
            d="
              M 742.35 173.09
              A 337 337 0 0 0
              742.35 846.91
            "
            stroke="#E94C50"
            strokeWidth="10"
            strokeLinecap="round"
          />

          {/* Green Solution Arc — Upper Right */}
          <path
            ref={greenTopRef}
            d="
              M 757.65 173.09
              A 337 337 0 0 1
              1086.91 502.35
            "
            stroke="#087D65"
            strokeWidth="10"
            strokeLinecap="round"
          />

          {/* Green Solution Arc — Lower Right */}
          <path
            ref={greenBottomRef}
            d="
              M 1086.91 517.65
              A 337 337 0 0 1
              757.65 846.91
            "
            stroke="#087D65"
            strokeWidth="10"
            strokeLinecap="round"
          />

          {/* Numbered Markers */}
          {markers.map(({ number, x, y }) => (
            <g key={number} transform={`translate(${x}, ${y})`}>
              <circle r="32" fill="#0D2C23" />
              <circle r="23.5" fill="#F8FFFC" />
              <text
                x="0"
                y="0"
                textAnchor="middle"
                dominantBaseline="central"
                fontSize="18"
                fontWeight="600"
                fill="#10251E"
              >
                {number}
              </text>
            </g>
          ))}
        </svg>
      </div>

      {/* 01 — Problem */}
      <article ref={problemRef} className={`${styles.contentBlock} ${styles.problem}`}>
        <h3>Problem</h3>

        <p>
          Kiddos had a solid product, but the old homepage read like a
          brochure — generic stock photos and a feature list, nothing that
          let a parent picture their own kid actually using it.
        </p>

        <p>
          The goal was to make the experience feel real before a parent
          ever signs up.
        </p>
      </article>

      {/* 02 — Structure & Messaging */}
      <article ref={structureRef} className={`${styles.contentBlock} ${styles.structure}`}>
        <h3>Structure &amp; Messaging</h3>

        <p>
          We rebuilt the page around what a parent actually wants to know
          first — is my kid safe, will they enjoy it, is it worth it —
          instead of a generic list of features.
        </p>
      </article>

      {/* 03 — Visual Identity */}
      <article ref={identityRef} className={`${styles.contentBlock} ${styles.identity}`}>
        <h3>Visual Identity</h3>

        <p>
          We replaced stock photography with real product shots and
          playful illustration, so the page feels as warm and welcoming as
          the product itself.
        </p>
      </article>
    </div>
  );

  if (!pinned) {
    return (
      <section className={styles.section} aria-labelledby="problem-solution-heading">
        {canvas}
      </section>
    );
  }

  return (
    <div ref={trackRef} className="relative h-[250vh]">
      <section
        className={`${styles.section} sticky top-0 flex h-screen w-full items-center justify-center overflow-hidden`}
        aria-labelledby="problem-solution-heading"
      >
        <div style={{ width: "min(100%, 158.2vh)" }}>{canvas}</div>
      </section>
    </div>
  );
}
