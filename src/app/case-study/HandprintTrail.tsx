"use client";

import { useEffect, useRef, type ReactNode } from "react";
import styles from "./HandprintTrail.module.css";

const PRINTS = [
  "/img/case-study/handprint-pink.png",
  "/img/case-study/handprint-orange.png",
  "/img/case-study/handprint-yellow.png",
];

const MIN_SPACING_PX = 14;
const MIN_INTERVAL_MS = 20;

// Pointer speed (px/ms) is mapped onto these ranges, so a slow hover gives a
// calm, lingering trail of smaller prints, and a fast swipe gives a quick,
// bigger, more energetic burst.
const SPEED_SLOW = 0.15;
const SPEED_FAST = 2.2;
const SIZE_MIN = 64;
const SIZE_MAX = 128;
const LIFETIME_SLOW_MS = 1100;
const LIFETIME_FAST_MS = 500;

const clamp01 = (n: number) => Math.min(1, Math.max(0, n));
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/** Leaves a speed-reactive trail of colorful handprints behind the cursor as it moves over its children. */
export function HandprintTrail({ children }: { children: ReactNode }) {
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let printIndex = 0;
    let lastX = -Infinity;
    let lastY = -Infinity;
    let lastSpawn = 0;
    let lastEventTime = 0;
    let lastEventX = -Infinity;
    let lastEventY = -Infinity;

    const onMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const now = performance.now();
      const rect = wrap.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      // Speed is measured between raw events (every move), independent of
      // whether a print is actually spawned this time.
      const dt = Math.max(1, now - lastEventTime);
      const rawDist = Math.hypot(x - lastEventX, y - lastEventY);
      const speed = lastEventTime ? rawDist / dt : 0;
      lastEventTime = now;
      lastEventX = x;
      lastEventY = y;

      if (x < 0 || y < 0 || x > rect.width || y > rect.height) return;

      const dist = Math.hypot(x - lastX, y - lastY);
      if (now - lastSpawn < MIN_INTERVAL_MS || dist < MIN_SPACING_PX) return;
      lastSpawn = now;
      lastX = x;
      lastY = y;

      const t = clamp01((speed - SPEED_SLOW) / (SPEED_FAST - SPEED_SLOW));
      const size = lerp(SIZE_MIN, SIZE_MAX, t) + Math.random() * 14;
      const lifetime = lerp(LIFETIME_SLOW_MS, LIFETIME_FAST_MS, t);
      const rot = Math.random() * 56 - 28;

      const img = document.createElement("img");
      img.src = PRINTS[printIndex % PRINTS.length];
      printIndex++;
      img.alt = "";
      img.className = styles.print;
      img.style.width = `${size}px`;
      img.style.left = `${x - size / 2}px`;
      img.style.top = `${y - size / 2}px`;
      img.style.setProperty("--rot", `${rot}deg`);
      img.style.transitionDuration = `${lifetime}ms`;

      wrap.appendChild(img);
      requestAnimationFrame(() => img.classList.add(styles.fade));
      window.setTimeout(() => img.remove(), lifetime);
    };

    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, []);

  return (
    <div ref={wrapRef} className={styles.wrap}>
      {children}
    </div>
  );
}
