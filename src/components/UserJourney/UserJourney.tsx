"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./UserJourney.module.css";

/** Band width (in scroll-progress units) over which an element fades/draws in. */
const BAND = 0.045;

/** 0 (hidden) -> 1 (fully revealed) as `progress` sweeps past `stop`. */
function reveal(progress: number, stop: number) {
  const v = (progress - stop) / BAND;
  return Math.max(0, Math.min(1, v));
}

/** Evenly spaced stop values between start and end, inclusive. */
function makeStops(start: number, end: number, count: number) {
  if (count <= 1) return [start];
  return Array.from({ length: count }, (_, i) => start + ((end - start) * i) / (count - 1));
}

/**
 * Tracks progress through a pinned scroll track, 0 -> 1.
 * The ref goes on a tall outer track; a sticky inner layer stays pinned
 * while progress sweeps 0 -> 1, then releases to normal scroll.
 */
function useSectionProgress() {
  const ref = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) {
      setProgress(1);
      return;
    }

    const el = ref.current;
    if (!el) return;

    let ticking = false;

    const update = () => {
      ticking = false;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const scrollable = rect.height - vh;
      const raw = scrollable > 0 ? -rect.top / scrollable : 1;
      setProgress(Math.max(0, Math.min(1, raw)));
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

  return [ref, progress] as const;
}

type NodeProps = {
  x: number;
  y: number;
  width: number;
  height?: number;
  lines: string[];
  primary?: boolean;
  reveal: number;
};

function FlowNode({
  x,
  y,
  width,
  height = 60,
  lines,
  primary = false,
  reveal: r,
}: NodeProps) {
  return (
    <g
      style={{
        opacity: r,
        transform: `translateY(${(1 - r) * 10}px) scale(${0.92 + r * 0.08})`,
        transformOrigin: `${x + width / 2}px ${y + height / 2}px`,
      }}
      className={styles.growIn}
    >
      <rect
        x={x}
        y={y}
        width={width}
        height={height}
        rx={height / 2}
        className={primary ? styles.primaryNode : styles.secondaryNode}
      />

      <text
        x={x + width / 2}
        y={y + height / 2}
        textAnchor="middle"
        dominantBaseline="middle"
        className={primary ? styles.primaryNodeText : styles.secondaryNodeText}
      >
        {lines.map((line, index) => (
          <tspan key={index} x={x + width / 2} dy={index === 0 ? -(lines.length - 1) * 10 : 21}>
            {line}
          </tspan>
        ))}
      </text>
    </g>
  );
}

function Connector({ d, reveal: r }: { d: string; reveal: number }) {
  return (
    <path
      d={d}
      className={`${styles.connector} ${styles.growIn}`}
      fill="none"
      pathLength={1}
      style={{
        strokeDasharray: 1,
        strokeDashoffset: 1 - r,
        opacity: r > 0 ? 1 : 0,
      }}
    />
  );
}

export default function UserJourney() {
  const [sectionRef, progress] = useSectionProgress();

  // Lane 1 — Account lifecycle: header, then node/connector/node/... in reading order.
  const s1 = makeStops(0.0, 0.26, 10);
  // Lane 2 — Storefront journey: longer chain, more branching.
  const s2 = makeStops(0.26, 0.64, 21);
  // Lane 3 — Customer workspace: main chain plus two secondary branches.
  const s3 = makeStops(0.64, 1.0, 16);

  let i1 = 0;
  let i2 = 0;
  let i3 = 0;

  const header1 = reveal(progress, s1[i1++]);
  const n1a = reveal(progress, s1[i1++]);
  const c1a = reveal(progress, s1[i1++]);
  const n1b = reveal(progress, s1[i1++]);
  const c1b = reveal(progress, s1[i1++]);
  const n1c = reveal(progress, s1[i1++]);
  const c1c = reveal(progress, s1[i1++]);
  const n1d = reveal(progress, s1[i1++]);
  const c1branch = reveal(progress, s1[i1++]);
  const n1rejected = reveal(progress, s1[i1++]);

  const header2 = reveal(progress, s2[i2++]);
  const n2home = reveal(progress, s2[i2++]);
  const c2branchTop = reveal(progress, s2[i2++]);
  const c2branchMid = reveal(progress, s2[i2++]);
  const c2branchBottom = reveal(progress, s2[i2++]);
  const n2menu = reveal(progress, s2[i2++]);
  const n2all = reveal(progress, s2[i2++]);
  const n2categories = reveal(progress, s2[i2++]);
  const c2mergeTop = reveal(progress, s2[i2++]);
  const c2mergeMid = reveal(progress, s2[i2++]);
  const c2mergeBottom = reveal(progress, s2[i2++]);
  const n2product = reveal(progress, s2[i2++]);
  const c2toCart = reveal(progress, s2[i2++]);
  const n2addToCart = reveal(progress, s2[i2++]);
  const c2toCartNode = reveal(progress, s2[i2++]);
  const n2cart = reveal(progress, s2[i2++]);
  const c2toCheckout = reveal(progress, s2[i2++]);
  const n2checkout = reveal(progress, s2[i2++]);
  const c2toOrder = reveal(progress, s2[i2++]);
  const n2orderRequest = reveal(progress, s2[i2++]);
  const n2annotation = reveal(progress, s2[i2++]);

  const header3 = reveal(progress, s3[i3++]);
  const n3workspace = reveal(progress, s3[i3++]);
  const c3a = reveal(progress, s3[i3++]);
  const n3orderRequest = reveal(progress, s3[i3++]);
  const c3b = reveal(progress, s3[i3++]);
  const n3staff = reveal(progress, s3[i3++]);
  const c3c = reveal(progress, s3[i3++]);
  const n3history = reveal(progress, s3[i3++]);
  const c3d = reveal(progress, s3[i3++]);
  const n3details = reveal(progress, s3[i3++]);
  const c3e = reveal(progress, s3[i3++]);
  const n3invoice = reveal(progress, s3[i3++]);
  const c3profile = reveal(progress, s3[i3++]);
  const n3profile = reveal(progress, s3[i3++]);
  const c3saved = reveal(progress, s3[i3++]);
  const n3saved = reveal(progress, s3[i3++]);

  return (
    <section className={styles.section} aria-labelledby="journey-heading">
      <div ref={sectionRef} className={styles.stickyTrack}>
        <div className={styles.stickyInner}>
          <div className={styles.container}>
            {/* Section header */}
            <header className={styles.header}>
          <h2 id="journey-heading" className={styles.heading}>
            <span>User journey.</span>

            <span className={styles.headingAccent}>From account access to order records.</span>
          </h2>

          <p className={styles.introduction}>
            A connected B2B experience spanning account onboarding, storefront navigation and
            customer order management.
          </p>
        </header>

        <div className={styles.diagramWrapper}>
          <svg
            viewBox="0 0 1440 720"
            className={styles.diagram}
            role="img"
            aria-label="Gemini Distribution account lifecycle, storefront journey and customer workspace"
          >
            <defs>
              <linearGradient id="journey-node-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#BEA8EC" />
                <stop offset="100%" stopColor="#AE93E1" />
              </linearGradient>
            </defs>

            {/* ========================
                01. ACCOUNT LIFECYCLE
            ======================== */}

            <g style={{ opacity: header1 }} className={styles.growIn}>
              <line x1="0" y1="0" x2="1440" y2="0" className={styles.divider} />

              <text x="0" y="55" className={styles.laneTitle}>
                Account lifecycle
              </text>

              <text x="0" y="83" className={styles.laneDescription}>
                <tspan x="0">Business account verification</tspan>
                <tspan x="0" dy="23">
                  and controlled access.
                </tspan>
              </text>
            </g>

            <FlowNode x={300} y={35} width={165} lines={["Account", "application"]} primary reveal={n1a} />
            <Connector d="M 465 65 H 515" reveal={c1a} />
            <FlowNode x={515} y={35} width={150} lines={["Pending", "review"]} primary reveal={n1b} />
            <Connector d="M 665 65 H 715" reveal={c1b} />
            <FlowNode x={715} y={35} width={160} lines={["Approved", "account"]} primary reveal={n1c} />
            <Connector d="M 875 65 H 925" reveal={c1c} />
            <FlowNode x={925} y={35} width={155} lines={["Account", "access"]} primary reveal={n1d} />

            <Connector
              d="M 590 95 V 135
                 Q 590 150 605 150
                 H 630"
              reveal={c1branch}
            />

            <FlowNode x={630} y={127} width={135} height={46} lines={["Rejected"]} reveal={n1rejected} />

            {/* ========================
                02. STOREFRONT JOURNEY
            ======================== */}

            <g style={{ opacity: header2 }} className={styles.growIn}>
              <line x1="0" y1="205" x2="1440" y2="205" className={styles.divider} />

              <text x="0" y="251" className={styles.laneTitle}>
                Storefront journey
              </text>

              <text x="0" y="281" className={styles.laneDescription}>
                <tspan x="0">Multiple navigation paths</tspan>
                <tspan x="0" dy="23">
                  within a unified storefront.
                </tspan>
              </text>
            </g>

            <FlowNode x={280} y={295} width={130} lines={["Homepage"]} primary reveal={n2home} />

            {/* Homepage branching connectors */}

            <Connector
              d="M 410 325 H 428
                 Q 442 325 442 310
                 V 265
                 Q 442 253 456 253
                 H 465"
              reveal={c2branchTop}
            />

            <Connector d="M 410 325 H 465" reveal={c2branchMid} />

            <Connector
              d="M 410 325 H 428
                 Q 442 325 442 340
                 V 385
                 Q 442 397 456 397
                 H 465"
              reveal={c2branchBottom}
            />

            <FlowNode x={465} y={230} width={180} height={46} lines={["Three-level menu"]} reveal={n2menu} />
            <FlowNode x={465} y={302} width={180} height={46} lines={["All products"]} reveal={n2all} />
            <FlowNode
              x={465}
              y={369}
              width={180}
              height={56}
              lines={["Four major", "categories"]}
              reveal={n2categories}
            />

            {/* Merge navigation paths */}

            <Connector
              d="M 645 253 H 655
                 Q 670 253 670 268
                 V 310
                 Q 670 325 685 325
                 H 695"
              reveal={c2mergeTop}
            />

            <Connector d="M 645 325 H 695" reveal={c2mergeMid} />

            <Connector
              d="M 645 397 H 655
                 Q 670 397 670 382
                 V 340
                 Q 670 325 685 325
                 H 695"
              reveal={c2mergeBottom}
            />

            <FlowNode x={695} y={295} width={130} lines={["Product", "page"]} primary reveal={n2product} />
            <Connector d="M 825 325 H 845" reveal={c2toCart} />
            <FlowNode x={845} y={295} width={130} lines={["Add to cart"]} primary reveal={n2addToCart} />
            <Connector d="M 975 325 H 995" reveal={c2toCartNode} />
            <FlowNode x={995} y={295} width={85} lines={["Cart"]} primary reveal={n2cart} />
            <Connector d="M 1080 325 H 1100" reveal={c2toCheckout} />
            <FlowNode x={1100} y={295} width={130} lines={["Checkout"]} primary reveal={n2checkout} />
            <Connector d="M 1230 325 H 1250" reveal={c2toOrder} />
            <FlowNode x={1250} y={295} width={145} lines={["Order", "request"]} primary reveal={n2orderRequest} />

            <text
              x="1322"
              y="379"
              textAnchor="middle"
              className={`${styles.annotation} ${styles.growIn}`}
              style={{ opacity: n2annotation }}
            >
              Shopify Draft Order
            </text>

            {/* ========================
                03. CUSTOMER WORKSPACE
            ======================== */}

            <g style={{ opacity: header3 }} className={styles.growIn}>
              <line x1="0" y1="455" x2="1440" y2="455" className={styles.divider} />

              <text x="0" y="503" className={styles.laneTitle}>
                Customer workspace
              </text>

              <text x="0" y="533" className={styles.laneDescription}>
                <tspan x="0">Order visibility and</tspan>
                <tspan x="0" dy="23">
                  self-service records.
                </tspan>
              </text>
            </g>

            <FlowNode x={280} y={490} width={165} lines={["Customer", "workspace"]} primary reveal={n3workspace} />
            <Connector d="M 445 520 H 480" reveal={c3a} />
            <FlowNode x={480} y={490} width={160} lines={["Order", "request"]} primary reveal={n3orderRequest} />
            <Connector d="M 640 520 H 675" reveal={c3b} />
            <FlowNode x={675} y={490} width={160} lines={["Staff", "confirmation"]} primary reveal={n3staff} />
            <Connector d="M 835 520 H 870" reveal={c3c} />
            <FlowNode x={870} y={490} width={150} lines={["Order", "history"]} primary reveal={n3history} />
            <Connector d="M 1020 520 H 1055" reveal={c3d} />
            <FlowNode x={1055} y={490} width={155} lines={["Order", "details"]} primary reveal={n3details} />
            <Connector d="M 1210 520 H 1245" reveal={c3e} />
            <FlowNode x={1245} y={490} width={165} lines={["Finalized", "invoice"]} primary reveal={n3invoice} />

            {/* Secondary account branches */}

            <Connector
              d="M 362 550 V 590
                 Q 362 605 377 605
                 H 410"
              reveal={c3profile}
            />

            <FlowNode x={410} y={582} width={175} height={46} lines={["Profile"]} reveal={n3profile} />

            <Connector
              d="M 362 590 V 655
                 Q 362 670 377 670
                 H 410"
              reveal={c3saved}
            />

            <FlowNode x={410} y={647} width={175} height={46} lines={["Saved locations"]} reveal={n3saved} />
          </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
