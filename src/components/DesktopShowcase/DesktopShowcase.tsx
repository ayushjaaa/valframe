import Image from "next/image";
import type { ReactNode } from "react";
import styles from "./DesktopShowcase.module.css";

interface DesktopShowcaseProps {
  leftLayout: ReactNode;
  rightLayout: ReactNode;
  laptopImage?: string;
  descriptionLabel?: string;
  descriptionText?: string;
  labelFontClassName?: string;
}

export default function DesktopShowcase({
  leftLayout,
  rightLayout,
  laptopImage = "/img/services-laptop-cutout.png",
  descriptionLabel = "Desktop & Tablet",
  descriptionText = "This Kiddos Learning Studio design is built to make a strong first impression on busy parents. A clean, playful layout keeps the focus on the fun — bright colors and friendly shapes for kids, clear structure and real information for parents — while every section stays balanced and easy to scan on both desktop and tablet.",
  labelFontClassName,
}: DesktopShowcaseProps) {
  return (
    <section className={styles.section}>
      <div className={styles.canvas}>

        {/* Background Green Glow */}
        <div
          className={styles.backgroundGlow}
          aria-hidden="true"
        />

        {/* Main Two Column Layout */}
        <div className={styles.showcaseGrid}>

          {/* LEFT COLUMN */}
          <div className={styles.leftColumn}>
            <div className={styles.leftWebsite}>

              {leftLayout}

            </div>
          </div>

          {/* RIGHT COLUMN */}
          <div className={styles.rightColumn}>

            {/* Description */}
            <div className={styles.description}>
              <h2 className={labelFontClassName}>{descriptionLabel}</h2>

              <p>{descriptionText}</p>
            </div>

            {/* Right Website Layout */}
            <div className={styles.rightWebsite}>

              {rightLayout}

              {/* Bottom Gradient Overlay */}
              <div
                className={styles.bottomFade}
                aria-hidden="true"
              />
            </div>

          </div>
        </div>

        {/* Independent Laptop Layer */}
        <div className={styles.laptop}>
          <Image
            src={laptopImage}
            alt="Laptop displaying the website design"
            fill
            unoptimized={laptopImage.endsWith(".svg")}
            sizes="(max-width: 700px) 65vw, 42vw"
            className={styles.laptopImage}
          />
        </div>

      </div>
    </section>
  );
}
