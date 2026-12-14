import { Reveal } from "@/components/motion";
import styles from "./ProjectStats.module.css";

const projectStats = [
  {
    number: "01",
    value: "2,048",
    description: "Shopify variant capacity per product",
  },
  {
    number: "02",
    value: "7 steps",
    description: "Wholesale application workflow",
  },
  {
    number: "03",
    value: "Aug 2026",
    description: "Platform launch",
  },
  {
    number: "04",
    value: "2 systems",
    description: "Storefront and admin panel",
  },
];

export default function ProjectStats() {
  return (
    <section className={styles.section} aria-labelledby="project-stats-heading">
      <div className={styles.container}>
        <div className={styles.topLine} aria-hidden="true" />

        <Reveal as="h2" id="project-stats-heading" className={styles.sectionLabel}>
          Project at a glance
        </Reveal>

        <div className={styles.statsGrid}>
          {projectStats.map((stat, i) => (
            <Reveal key={stat.number} as="article" delay={i * 90} className={styles.statItem}>
              <span className={styles.statNumber}>{stat.number}</span>
              <h3 className={styles.statValue}>{stat.value}</h3>
              <p className={styles.statDescription}>{stat.description}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
