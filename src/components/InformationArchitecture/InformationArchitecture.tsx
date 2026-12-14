import {
  Search,
  ChevronRight,
  ArrowRight,
  ArrowLeft,
} from "lucide-react";

import { Reveal } from "@/components/motion";
import styles from "./InformationArchitecture.module.css";

const categories = [
  { label: "Product type A", active: true },
  { label: "Product type B", active: false },
  { label: "Product type C", active: false },
];

const brands = [
  { label: "Brand A", active: true },
  { label: "Brand B", active: false },
  { label: "Brand C", active: false },
];

const products = [
  { label: "Product A", active: false },
  { label: "Product B", active: false },
];

type MenuItem = {
  label: string;
  active: boolean;
};

/* =====================================
   Reusable illustrative menu row
===================================== */

function MenuRow({ item }: { item: MenuItem }) {
  return (
    <div
      className={`${styles.menuRow} ${
        item.active ? styles.activeRow : ""
      }`}
    >
      <span>{item.label}</span>

      <ChevronRight
        className={styles.chevron}
        strokeWidth={1.6}
      />
    </div>
  );
}

/* =====================================
   Search field illustration
===================================== */

function SearchField({
  placeholder,
}: {
  placeholder: string;
}) {
  return (
    <div className={styles.searchField}>
      <Search
        className={styles.searchIcon}
        strokeWidth={1.5}
      />

      <span>{placeholder}</span>
    </div>
  );
}

/* =====================================
   Numbered column annotation
===================================== */

function Annotation({ label }: { label: string }) {
  return (
    <div className={styles.annotation}>
      <span className={styles.annotationLabel}>
        {label}
      </span>

      <div className={styles.annotationLine} />

      <span className={styles.annotationDot} />
    </div>
  );
}

/* =====================================
   Bottom hierarchy diagram
===================================== */

function NavigationPath({
  steps,
}: {
  steps: string[];
}) {
  return (
    <div className={styles.navigationPath}>
      {steps.map((step, index) => (
        <div
          className={styles.pathItem}
          key={step}
        >
          <span className={styles.pathPill}>
            {step}
          </span>

          {index !== steps.length - 1 && (
            <ArrowRight
              className={styles.pathArrow}
              strokeWidth={1.5}
            />
          )}
        </div>
      ))}
    </div>
  );
}

/* =====================================
   Main section
===================================== */

export default function InformationArchitecture() {
  return (
    <section
      className={styles.section}
      aria-labelledby="architecture-heading"
    >
      <div className={styles.container}>

        {/* Section header */}
        <header className={styles.header}>

          <span className={styles.bigNumber} aria-hidden="true">01</span>

          <div className={styles.headingGroup}>
            <span className={styles.eyebrow}>
              01 / Information Architecture
            </span>

            <Reveal
              as="h2"
              id="architecture-heading"
              delay={80}
              className={styles.heading}
            >
              <span>One catalogue.</span>

              <span className={styles.headingAccent}>
                Different paths.
              </span>
            </Reveal>
          </div>

          <Reveal as="p" delay={160} className={styles.introduction}>
            A flexible hierarchy for brand-led
            <br className={styles.desktopBreak} />
            and category-led discovery.
          </Reveal>

        </header>

        {/* Main interface composition */}
        <figure className={styles.menuStage}>

          {/* Annotation labels */}
          <div className={styles.annotationsGrid}>
            <Annotation label="01 / Category" />
            <Annotation label="02 / Contextual group" />
            <Annotation label="03 / Product" />
          </div>

          {/* Floating mega menu */}
          <Reveal as="div" variant="zoom" delay={120} className={styles.megaMenu}>

            {/* Column 01 — Categories */}
            <div
              className={`${styles.menuColumn} ${styles.categoryColumn}`}
            >
              <div className={styles.categoryList}>
                {categories.map((category) => (
                  <MenuRow
                    key={category.label}
                    item={category}
                  />
                ))}
              </div>
            </div>

            {/* Column 02 — Contextual grouping */}
            <div
              className={`${styles.menuColumn} ${styles.brandColumn}`}
            >
              <h3 className={styles.columnTitle}>
                Shop By Brand
              </h3>

              <SearchField placeholder="Search brands..." />

              <div className={styles.menuList}>
                {brands.map((brand) => (
                  <MenuRow
                    key={brand.label}
                    item={brand}
                  />
                ))}
              </div>

              <div className={styles.columnFooter}>
                <span>View All Brands</span>
                <ArrowLeft strokeWidth={1.6} />
              </div>
            </div>

            {/* Column 03 — Product records */}
            <div
              className={`${styles.menuColumn} ${styles.productColumn}`}
            >
              <h3 className={styles.columnTitle}>
                Shop Products
              </h3>

              <SearchField placeholder="Search products..." />

              <div className={styles.menuList}>
                {products.map((product) => (
                  <MenuRow
                    key={product.label}
                    item={product}
                  />
                ))}
              </div>

              <div className={styles.columnFooter}>
                <span>View All Products</span>
                <ArrowLeft strokeWidth={1.6} />
              </div>
            </div>

          </Reveal>

          <figcaption className={styles.srOnly}>
            Illustrative three-level catalogue interface.
          </figcaption>

        </figure>

        {/* Bottom architecture comparison */}
        <div className={styles.comparison}>

          {/* Brand-led hierarchy */}
          <Reveal as="article" variant="left" className={styles.comparisonItem}>

            <h3 className={styles.comparisonTitle}>
              Brand-led
            </h3>

            <p className={styles.comparisonDescription}>
              For categories organized by manufacturer brands.
            </p>

            <NavigationPath
              steps={["Category", "Brand", "Product"]}
            />

          </Reveal>

          {/* Category-led hierarchy */}
          <Reveal
            as="article"
            variant="right"
            delay={100}
            className={`${styles.comparisonItem} ${styles.categoryComparison}`}
          >

            <h3 className={styles.comparisonTitle}>
              Category-led
            </h3>

            <p className={styles.comparisonDescription}>
              For categories organized by product subcategories
              (e.g., Product type A, Product type B).
            </p>

            <NavigationPath
              steps={[
                "Category",
                "Subcategory",
                "Product",
              ]}
            />

          </Reveal>

        </div>

      </div>
    </section>
  );
}
