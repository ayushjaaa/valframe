import { Reveal } from "@/components/motion";
import styles from "./DefiningSuccess.module.css";

const badges = [
  "Gemini Distribution",
  "3 goals",
  "3 key metrics",
  "Vape wholesale buyers",
];

const metrics = [
  {
    id: "01",
    title: "Licence verification rate",
    description: [
      "Applications that clear the",
      "7-step compliance check.",
    ],
    value: null,
  },
  {
    id: "02",
    title: "Login-to-order rate",
    description: [
      "Approved buyers moving from",
      "price gate to flavour grid.",
    ],
    value: null,
  },
  {
    id: "03",
    title: "Reorder completion rate",
    description: [
      "Repeat buyers using the",
      "one-click reorder button.",
    ],
    value: null,
  },
];

const goals = [
  {
    id: "01",
    title: ["Simplify", "onboarding"],
    metric: "Measured by licence verification rate",
    statement: "Turn a business-licence upload into a ",
    highlight: "byte-verified, 7-step application.",
    badge: "Account access",
  },
  {
    id: "02",
    title: ["Make ordering", "easier"],
    metric: "Measured by login-to-order rate",
    statement:
      "Gate pricing by account tier and province, then let buyers build a ",
    highlight: "multi-flavour order in one pass.",
    badge: "Catalog UX",
  },
  {
    id: "03",
    title: ["Speed up", "repeat orders"],
    metric: "Measured by reorder completion rate",
    statement: "Turn a buyer's order history into a ",
    highlight: "single reorder click, with live stock.",
    badge: "Reorder flow",
  },
];

type Metric = (typeof metrics)[number];
type Goal = (typeof goals)[number];

/* ===================================
   100-cell metric matrix
=================================== */

function MetricMatrix() {
  return (
    <div
      className={styles.matrix}
      aria-hidden="true"
    >
      {Array.from({ length: 100 }).map((_, index) => (
        <span
          key={index}
          className={styles.matrixCell}
        />
      ))}
    </div>
  );
}

/* ===================================
   First row: Metric card
=================================== */

function MetricCard({ metric, delay }: { metric: Metric; delay: number }) {
  return (
    <Reveal as="article" delay={delay} className={styles.metricCard}>

      <div className={styles.metricHeader}>
        <span
          className={styles.metricValue}
          aria-label="Result not available"
        >
          {metric.value ?? "—"}
        </span>

        <span className={styles.metricBadge}>
          Metric
        </span>
      </div>

      <h3 className={styles.metricTitle}>
        {metric.title}
      </h3>

      <MetricMatrix />

      <p className={styles.metricDescription}>
        {metric.description.map((line, index) => (
          <span key={index}>{line} </span>
        ))}
      </p>

    </Reveal>
  );
}

/* ===================================
   Second row: Goal card
=================================== */

function GoalCard({ goal, delay }: { goal: Goal; delay: number }) {
  return (
    <Reveal as="article" delay={delay} className={styles.goalCard}>

      <div className={styles.goalHeader}>

        <div className={styles.goalNumber}>
          {goal.id}
        </div>

        <div className={styles.goalHeadingGroup}>
          <h3 className={styles.goalTitle}>
            {goal.title.map((line, index) => (
              <span key={index}>{line} </span>
            ))}
          </h3>

          <p className={styles.goalMetric}>
            {goal.metric}
          </p>
        </div>

      </div>

      <p className={styles.goalStatement}>
        &ldquo;{goal.statement}
        <span className={styles.highlight}>
          {goal.highlight}
        </span>
        &rdquo;
      </p>

      <div className={styles.goalBadge}>
        {goal.badge}
      </div>

    </Reveal>
  );
}

/* ===================================
   Main section
=================================== */

export default function DefiningSuccess() {
  return (
    <section
      className={styles.section}
      aria-labelledby="success-heading"
    >
      <div className={styles.container}>

        {/* Top editorial header */}
        <header className={styles.header}>

          <Reveal
            as="h2"
            id="success-heading"
            className={styles.heading}
          >
            <span>Defining success</span>
            <span className={styles.headingAccent}>
              for Gemini&apos;s wholesale buyers
            </span>
          </Reveal>

          <Reveal as="p" delay={120} className={styles.introduction}>
            Three metrics tied to Gemini
            Distribution&apos;s own workflow —
            from licence sign-up to reorder.
          </Reveal>

        </header>

        {/* Lavender category badges */}
        <div className={styles.badges}>
          {badges.map((badge, i) => (
            <Reveal
              key={badge}
              as="span"
              variant="fade"
              delay={200 + i * 60}
              className={styles.badge}
            >
              {badge}
            </Reveal>
          ))}
        </div>

        {/* Six aligned cards */}
        <div className={styles.cardsGrid}>

          {metrics.map((metric, i) => (
            <MetricCard
              key={`metric-${metric.id}`}
              metric={metric}
              delay={i * 90}
            />
          ))}

          {goals.map((goal, i) => (
            <GoalCard
              key={`goal-${goal.id}`}
              goal={goal}
              delay={i * 90}
            />
          ))}

        </div>

      </div>
    </section>
  );
}
