/* eslint-disable @next/next/no-img-element */
"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

export type FocusPoint = {
  /** % down the full-page screenshot where this section/detail starts */
  y: number;
  label: string;
};

const SCROLL_MS = 16000;
const LAUNCH_MS = 750;
/** aspect-video */
const CONTAINER_ASPECT = 16 / 9;

/**
 * Auto-scrolls down a tall, full-page Figma screenshot like someone
 * scrolling the real site, then hands off to the live, coded version.
 * Pauses on hover, and dots/arrows jump to a section without breaking the
 * scroll motion. Clicking "View Live Site" zooms into the current frame and
 * flashes through to the real page, instead of a plain link jump.
 */
export default function DesignTour({
  image,
  alt,
  points,
  liveHref,
  onClose,
}: {
  image: string;
  alt: string;
  points: FocusPoint[];
  liveHref?: string;
  onClose: () => void;
}) {
  const router = useRouter();
  const [progress, setProgress] = useState(0); // 0..1 down the page
  const [paused, setPaused] = useState(false);
  const [launching, setLaunching] = useState(false);
  // containerH / contentH — how much of the tall image is visible at once.
  const [visibleFraction, setVisibleFraction] = useState(1);

  const dirRef = useRef(1);
  const progressRef = useRef(0);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    let last = performance.now();
    const tick = (now: number) => {
      const dt = now - last;
      last = now;
      if (!paused && !launching) {
        let p = progressRef.current + (dirRef.current * dt) / SCROLL_MS;
        if (p >= 1) {
          p = 1;
          dirRef.current = -1;
        } else if (p <= 0) {
          p = 0;
          dirRef.current = 1;
        }
        progressRef.current = p;
        setProgress(p);
      }
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [paused, launching]);

  const jumpTo = (y: number) => {
    progressRef.current = y / 100;
    setProgress(progressRef.current);
  };

  const scrollRange = -(1 - visibleFraction) * 100; // most-negative translateY%
  const translateY = progress * scrollRange;

  const activeIndex = points.reduce(
    (best, p, i) => (p.y / 100 <= progress + 0.001 ? i : best),
    0,
  );

  const launch = () => {
    if (!liveHref || launching) return;
    setLaunching(true);
    setTimeout(() => router.push(liveHref), LAUNCH_MS);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (launching) return;
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") jumpTo(points[Math.min(activeIndex + 1, points.length - 1)].y);
      if (e.key === "ArrowLeft") jumpTo(points[Math.max(activeIndex - 1, 0)].y);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [onClose, launching, activeIndex]);

  const launchScale = launching ? 1.6 : 1;

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 md:p-10" onClick={launching ? undefined : onClose}>
      <div className="relative flex w-full max-w-[920px] flex-col gap-4" onClick={(e) => e.stopPropagation()}>
        <div
          className="relative aspect-video w-full overflow-hidden rounded-[16px] bg-black shadow-[0_40px_90px_-30px_rgba(0,0,0,0.6)] md:rounded-[20px]"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          <img
            alt={alt}
            src={image}
            onLoad={(e) => {
              const img = e.currentTarget;
              const imageAspect = img.naturalWidth / img.naturalHeight;
              setVisibleFraction(Math.min(1, imageAspect / CONTAINER_ASPECT));
            }}
            className="absolute top-0 left-0 w-full h-auto"
            style={{
              transitionProperty: "transform",
              transitionDuration: launching ? `${LAUNCH_MS}ms` : "80ms",
              transitionTimingFunction: launching ? "cubic-bezier(0.55,0,1,0.45)" : "linear",
              transformOrigin: "50% 50%",
              transform: `translateY(${translateY}%) scale(${launchScale})`,
            }}
          />

          {/* flashes to white as we "dive in", then the real page takes over */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 bg-white transition-opacity"
            style={{ transitionDuration: `${LAUNCH_MS}ms`, opacity: launching ? 1 : 0 }}
          />

          {!launching && (
            <>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close preview"
                className="absolute top-4 right-4 flex size-9 items-center justify-center rounded-full bg-black/50 text-white backdrop-blur transition-colors hover:bg-black/70"
              >
                ✕
              </button>

              <button
                type="button"
                onClick={() => jumpTo(points[Math.max(activeIndex - 1, 0)].y)}
                aria-label="Previous detail"
                className="absolute top-1/2 left-3 flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/40 text-white backdrop-blur transition-colors hover:bg-black/70"
              >
                ‹
              </button>
              <button
                type="button"
                onClick={() => jumpTo(points[Math.min(activeIndex + 1, points.length - 1)].y)}
                aria-label="Next detail"
                className="absolute top-1/2 right-3 flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-black/40 text-white backdrop-blur transition-colors hover:bg-black/70"
              >
                ›
              </button>

              {/* scroll progress bar, doubles as a scrubber */}
              <div className="absolute bottom-0 left-0 flex w-full flex-col gap-3 bg-gradient-to-t from-black/70 to-transparent p-5">
                <span className="text-[14px] font-medium text-white">{points[activeIndex]?.label}</span>
                <div
                  className="relative h-1.5 w-full cursor-pointer rounded-full bg-white/25"
                  onClick={(e) => {
                    const rect = e.currentTarget.getBoundingClientRect();
                    jumpTo(((e.clientX - rect.left) / rect.width) * 100);
                  }}
                >
                  <div className="absolute top-0 left-0 h-full rounded-full bg-brand" style={{ width: `${progress * 100}%` }} />
                  {points.map((p) => (
                    <span
                      key={p.label}
                      className="absolute top-1/2 size-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/70"
                      style={{ left: `${p.y}%` }}
                    />
                  ))}
                </div>
              </div>
            </>
          )}
        </div>

        <div className={`flex items-center justify-between gap-4 transition-opacity ${launching ? "opacity-0" : "opacity-100"}`}>
          <p className="text-[14px] text-white/70">Figma design walkthrough — tap through to see it live.</p>
          {liveHref ? (
            <button
              type="button"
              onClick={launch}
              className="shrink-0 cursor-pointer rounded-[8px] bg-brand px-5 py-2.5 text-[14px] font-medium text-white transition-opacity hover:opacity-90"
            >
              View Live Site →
            </button>
          ) : (
            <span className="shrink-0 rounded-[8px] bg-white/10 px-5 py-2.5 text-[14px] font-medium text-white/60">
              Live site coming soon
            </span>
          )}
        </div>
      </div>
    </div>,
    document.body,
  );
}
