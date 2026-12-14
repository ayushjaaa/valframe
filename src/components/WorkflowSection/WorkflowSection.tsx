"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  UsersRound,
  Layers,
  Monitor,
  CodeXml,
  MousePointer2,
} from "lucide-react";

import { Reveal } from "@/components/motion";
import styles from "./WorkflowSection.module.css";

const workflowSteps = [
  {
    id: "discover",
    number: "01",
    title: "Discover",
    description: [
      "Map wholesale buyers, catalog",
      "complexity and ordering pain",
      "points.",
    ],
    badge: "Research",
    icon: UsersRound,
    progress: 29.4,
  },
  {
    id: "define",
    number: "02",
    title: "Define",
    description: [
      "Structure account approvals,",
      "pricing rules and order flows.",
    ],
    badge: "Flows & rules",
    icon: Layers,
    progress: 60.8,
  },
  {
    id: "design",
    number: "03",
    title: "Design",
    description: [
      "Create a clear storefront and",
      "efficient admin experience.",
    ],
    badge: "UX & UI",
    icon: Monitor,
    progress: 73.5,
  },
  {
    id: "build",
    number: "04",
    title: "Build & refine",
    description: [
      "Integrate Shopify, validate",
      "inventory and test checkout.",
    ],
    badge: "Implementation",
    icon: CodeXml,
    progress: 88.5,
  },
];

type WorkflowStep = (typeof workflowSteps)[number];

function WorkflowCard({ step, activation }: { step: WorkflowStep; activation: number }) {
  const Icon = step.icon;
  const isDark = activation > 0.5;

  return (
    <article className={`${styles.card} ${styles[step.id]} ${isDark ? styles.cardActive : ""}`}>
      <div className={styles.cardOverlay} style={{ opacity: activation }} aria-hidden="true" />

      <div className={styles.cardContent}>
        <h3 className={styles.cardTitle}>
          {step.number} / {step.title}
        </h3>

        <p className={styles.cardDescription}>
          {step.description.map((line, index) => (
            <span key={index}>{line} </span>
          ))}
        </p>

        <div className={styles.cardBottom}>
          <div className={styles.badge}>
            <Icon className={styles.badgeIcon} strokeWidth={1.65} aria-hidden="true" />
            <span>{step.badge}</span>
          </div>

          <div className={styles.progressContainer} aria-hidden="true">
            <div className={styles.progressTrack}>
              <span
                className={styles.progressFill}
                style={{ width: `${step.progress}%` }}
              />
            </div>

            <div className={styles.ruler}>
              {Array.from({ length: 17 }).map((_, index) => (
                <span key={index} className={styles.rulerTick} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function WorkflowSection() {
  const scrollSectionRef = useRef<HTMLDivElement>(null);
  const [activations, setActivations] = useState<number[]>(() => workflowSteps.map(() => 0));

  useEffect(() => {
    const el = scrollSectionRef.current;
    if (!el) return;

    let ticking = false;

    const updateActivations = () => {
      ticking = false;

      if (window.innerWidth < 768) {
        setActivations(workflowSteps.map(() => 0));
        return;
      }

      const rect = el.getBoundingClientRect();
      const scrollable = rect.height - window.innerHeight;
      if (scrollable <= 0) return;

      const progress = Math.min(1, Math.max(0, -rect.top / scrollable));
      const continuousIndex = progress * workflowSteps.length;

      const next = workflowSteps.map((_, i) => {
        const distance = Math.abs(continuousIndex - (i + 0.5));
        return Math.max(0, Math.min(1, 1 - distance));
      });
      setActivations(next);
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateActivations);
      }
    };

    updateActivations();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <div ref={scrollSectionRef} className={styles.scrollSection}>
      <section className={styles.stickyWrapper} aria-labelledby="workflow-heading">
        <div className={styles.section}>
          <div className={styles.canvas}>
            <div className={styles.cursorAnnotation} aria-hidden="true">
              <MousePointer2 className={styles.cursorIcon} fill="#8F69CE" strokeWidth={0} />
              <span className={styles.cursorLabel}>Product design</span>
            </div>

            <div className={styles.cards}>
              {workflowSteps.map((step, index) => (
                <WorkflowCard key={step.id} step={step} activation={activations[index]} />
              ))}
            </div>

            <div className={styles.designerArtwork}>
              <Image
                src="/img/work/workflow-reference.png"
                alt="Designer seated in an office chair working on a laptop"
                fill
                sizes="100vw"
                className={styles.designerImage}
              />
            </div>

            <div className={styles.introduction}>
              <Reveal as="h2" id="workflow-heading" className={styles.heading}>
                Our <span>workflow</span>
              </Reveal>

              <Reveal as="p" delay={120} className={styles.description}>
                <span>From wholesale requirements to a working</span>
                <span>platform, every design decision connects buyer</span>
                <span>experience with business operations.</span>
              </Reveal>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
