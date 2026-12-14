/* eslint-disable @next/next/no-img-element */
import { Reveal } from "@/components/motion";
import styles from "./ProjectOverview.module.css";

const projectDetails = [
  {
    label: "Industry",
    value: "Wholesale distribution",
  },
  {
    label: "Scope",
    value: "Storefront & admin panel",
  },
  {
    label: "Designed by",
    value: "Valframe Web Solutions",
  },
];

export default function ProjectOverview() {
  return (
    <section className={styles.section} aria-labelledby="project-overview">
      <div className={styles.container}>
        <Reveal variant="fade" className={styles.sectionLabel}>
          <span>GD</span>
          <span>/</span>
          <span>Project overview</span>
        </Reveal>

        <div className={styles.introduction}>
          <Reveal as="h2" id="project-overview" delay={100} className={styles.heading}>
            <strong>Gemini Distribution</strong> is a custom B2B wholesale
            <br className={styles.desktopBreak} />
            platform that connects a complex product catalogue,
            <br className={styles.desktopBreak} />
            business accounts and order management within one
            <br className={styles.desktopBreak} />
            digital experience.
          </Reveal>
        </div>

        <div className={styles.bottomLayout}>
          <Reveal variant="left" delay={150} className={styles.truckWrapper}>
            <img
              src="/img/work/gemini-distribution-truck.png"
              alt="Gemini Distribution branded delivery truck mockup"
              className={styles.truckImage}
            />
          </Reveal>

          <Reveal variant="right" delay={220} className={styles.projectInformation}>
            <div className={styles.badges}>
              <span className={styles.darkBadge}>B2B Platform</span>
              <span className={styles.purpleBadge}>Headless Shopify</span>
            </div>

            <dl className={styles.details}>
              {projectDetails.map((detail, i) => (
                <Reveal key={detail.label} as="div" delay={280 + i * 70} className={styles.detailRow}>
                  <dt className={styles.detailLabel}>{detail.label}</dt>
                  <span className={styles.separator} aria-hidden="true">
                    /
                  </span>
                  <dd className={styles.detailValue}>{detail.value}</dd>
                </Reveal>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
