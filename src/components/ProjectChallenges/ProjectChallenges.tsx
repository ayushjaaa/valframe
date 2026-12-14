import {
  LayoutGrid,
  Tag,
  Layers3,
  ShieldCheck,
} from "lucide-react";

import { Reveal } from "@/components/motion";
import styles from "./ProjectChallenges.module.css";

const challenges = [
  {
    id: "01",
    title: "Catalogue complexity",
    description:
      "Different category structures require a flexible and consistent information model.",
    icon: LayoutGrid,
    featured: false,
  },
  {
    id: "02",
    title: "Account-based pricing",
    description:
      "Pricing visibility depends on the account type and applicable business rules.",
    icon: Tag,
    featured: true,
  },
  {
    id: "03",
    title: "Variant-rich data",
    description:
      "A single product record can contain many variants and attributes.",
    icon: Layers3,
    featured: false,
  },
  {
    id: "04",
    title: "Account verification",
    description:
      "Business account access requires a clear review and approval process.",
    icon: ShieldCheck,
    featured: false,
  },
];

export default function ProjectChallenges() {
  return (
    <section
      className={styles.section}
      aria-labelledby="challenge-heading"
    >
      <div className={styles.container}>

        {/* Section introduction */}
        <header className={styles.header}>

          <div className={styles.headingGroup}>

            <span className={styles.eyebrow}>
              The Challenge
            </span>

            <Reveal
              as="h2"
              id="challenge-heading"
              delay={80}
              className={styles.heading}
            >
              <span>A complex catalogue.</span>

              <span className={styles.headingAccent}>
                Four design challenges.
              </span>
            </Reveal>

          </div>

          <Reveal as="p" delay={160} className={styles.introduction}>
            Wholesale platforms require a different
            approach to information architecture,
            account access and transaction management.
          </Reveal>

        </header>

        {/* Four challenge cards */}
        <div className={styles.cardsGrid}>

          {challenges.map((challenge, i) => {
            const Icon = challenge.icon;

            return (
              <Reveal
                key={challenge.id}
                as="article"
                delay={i * 90}
                className={`${styles.card} ${
                  challenge.featured
                    ? styles.featuredCard
                    : ""
                }`}
              >

                {/* Card number and icon */}
                <div className={styles.cardTop}>

                  <span className={styles.cardNumber}>
                    {challenge.id}
                  </span>

                  <Icon
                    className={styles.cardIcon}
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />

                </div>

                {/* Card heading */}
                <h3 className={styles.cardTitle}>
                  {challenge.title}
                </h3>

                {/* Subtle separator */}
                <div
                  className={styles.cardDivider}
                  aria-hidden="true"
                />

                {/* Card description */}
                <p className={styles.cardDescription}>
                  {challenge.description}
                </p>

              </Reveal>
            );
          })}

        </div>

      </div>
    </section>
  );
}
