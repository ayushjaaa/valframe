/* eslint-disable @next/next/no-img-element */
"use client";

import { useEffect, useRef } from "react";
import Nav from "@/components/Nav";
import { Reveal } from "@/components/motion";
import styles from "./GeminiHero.module.css";

const LIVE_SITE_URL = "https://www.geminidistribution.ca/";

export default function GeminiHero() {
  const circleRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLDivElement>(null);
  const typographyRef = useRef<HTMLParagraphElement>(null);
  const monitorStageRef = useRef<HTMLDivElement>(null);

  // Parallax: as the hero scrolls past, the background "gemini" wordmark
  // drifts down a little slower than the page (feels distant), and the
  // monitor drifts up a little faster (feels closer) — depth from two
  // layers moving at different rates, driven off the canvas's own scroll
  // position rather than a fixed scroll range.
  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) return;

    let ticking = false;

    const update = () => {
      ticking = false;
      const canvas = canvasRef.current;
      if (!canvas) return;

      const rect = canvas.getBoundingClientRect();
      const scrolled = Math.min(Math.max(-rect.top, 0), rect.height);

      if (typographyRef.current) {
        typographyRef.current.style.transform = `translate(-50%, ${scrolled * 0.16}px)`;
      }
      if (monitorStageRef.current) {
        monitorStageRef.current.style.transform = `translateY(${scrolled * -0.08}px)`;
      }
    };

    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // The monitor photo has transparent margins around the (slightly
  // tilted) device, wider on the left/right and taller above it than
  // below. Clamp to the device's actual silhouette so the circle never
  // floats above/beside it in that empty space.
  const MIN_X_PCT = 0.15;
  const MAX_X_PCT = 0.85;
  const MIN_Y_PCT = 0.24;
  const MAX_Y_PCT = 0.75;

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const circle = circleRef.current;
    if (!circle) return;

    const rawX = e.clientX - rect.left;
    const rawY = e.clientY - rect.top;

    const x = Math.min(Math.max(rawX, rect.width * MIN_X_PCT), rect.width * MAX_X_PCT);
    const y = Math.min(Math.max(rawY, rect.height * MIN_Y_PCT), rect.height * MAX_Y_PCT);

    circle.style.left = `${x - circle.offsetWidth / 2}px`;
    circle.style.top = `${y - circle.offsetHeight / 2}px`;
  };

  return (
    <section id="top" className={styles.hero}>
      <Nav />

      <div ref={canvasRef} className={styles.canvas}>
        <p ref={typographyRef} className={styles.backgroundTypography} aria-hidden="true">
          <span>gemini</span>
        </p>

        <div className={styles.topBar}>
          <img
            src="/img/work/gemini-hero-logo.webp"
            alt="Gemini Distribution"
            className={styles.logo}
          />

          <div className={styles.badges}>
            <span className={styles.badgePill}>UI/UX CASE STUDY</span>
            <span className={styles.badgePill}>2026</span>
          </div>
        </div>

        <div className={styles.ambientGlow} />
        <div className={styles.groundShadow} />
        <div className={styles.bottomFade} aria-hidden="true" />

        <div ref={monitorStageRef} className={styles.monitorStage}>
          <Reveal variant="clip" delay={300} className={styles.monitorWrap}>
            <a
              href={LIVE_SITE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.monitorLink}
              onMouseMove={handleMouseMove}
              aria-label="Visit the live Gemini Distribution site"
            >
              <img
                src="/img/work/gemini-hero-monitor.webp"
                alt="Gemini Distribution wholesale portal storefront"
                className={styles.monitorImg}
              />

              <div ref={circleRef} className={styles.cursorCircle} aria-hidden="true">
                <span>View Live Site</span>
              </div>
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
