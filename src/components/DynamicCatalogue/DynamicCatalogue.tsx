import {
  Search,
  ChevronDown,
  ChevronUp,
} from "lucide-react";

import { Reveal } from "@/components/motion";
import styles from "./DynamicCatalogue.module.css";

/* =====================================
   Reusable category row
===================================== */

type CategoryRowProps = {
  label: string;
  active?: boolean;
  strong?: boolean;
  chevron?: boolean;
};

function CategoryRow({
  label,
  active = false,
  strong = false,
  chevron = true,
}: CategoryRowProps) {
  return (
    <div
      className={[
        styles.categoryRow,
        active ? styles.activeRow : "",
        strong ? styles.strongRow : "",
      ].join(" ")}
    >
      <span>{label}</span>

      {chevron && (
        <ChevronDown
          className={styles.chevron}
          strokeWidth={1.5}
        />
      )}
    </div>
  );
}

/* =====================================
   Panel title
===================================== */

function PanelTitle({
  number,
  title,
}: {
  number: string;
  title: string;
}) {
  return (
    <h3 className={styles.panelTitle}>
      <span className={styles.panelNumber}>
        {number} /
      </span>

      <span>{title}</span>
    </h3>
  );
}

/* =====================================
   Panel 01 — Nested taxonomy
===================================== */

function TaxonomyPanel() {
  return (
    <Reveal as="article" variant="left" className={styles.panelGroup}>

      <PanelTitle
        number="01"
        title="Nested taxonomy"
      />

      <div className={`${styles.panel} ${styles.taxonomyPanel}`}>

        <span className={styles.panelEyebrow}>
          Categories
        </span>

        <div className={styles.categoryTree}>

          <CategoryRow
            label="Category A"
            strong
          />

          <CategoryRow
            label="Category B"
            strong
          />

          {/* First nested category level */}
          <div className={styles.treeBranch}>

            <CategoryRow
              label="Subcategory"
              active
            />

            {/* Second nested category level */}
            <div className={styles.productGroups}>

              <CategoryRow
                label="Product group 01"
                active
                chevron={false}
              />

              <CategoryRow
                label="Product group 02"
                chevron={false}
              />

              <CategoryRow
                label="Product group 03"
                chevron={false}
              />

            </div>

            <CategoryRow label="Subcategory 02" />

            <CategoryRow label="Subcategory 03" />

          </div>
        </div>
      </div>
    </Reveal>
  );
}

/* =====================================
   Panel 02 — Shared controls
===================================== */

function SharedControlsPanel() {
  return (
    <Reveal as="article" delay={100} className={styles.panelGroup}>

      <PanelTitle
        number="02"
        title="Shared controls"
      />

      <div
        className={`${styles.panel} ${styles.controlsPanel}`}
      >

        {/* Search field illustration */}
        <div className={styles.searchField}>

          <Search
            className={styles.searchIcon}
            strokeWidth={1.5}
          />

          <span>Search</span>

        </div>

        <div className={styles.controlDivider} />

        {/* Brand filter heading */}
        <div className={styles.controlHeading}>
          <span>Brand</span>

          <ChevronDown
            className={styles.chevron}
            strokeWidth={1.5}
          />
        </div>

        <div className={styles.controlDivider} />

        {/* Price range illustration */}
        <div className={styles.priceSection}>

          <div className={styles.controlHeading}>
            <span>Price range</span>

            <ChevronUp
              className={styles.chevron}
              strokeWidth={1.5}
            />
          </div>

          <div className={styles.rangeLabels}>
            <span>$0</span>
            <span>$200+</span>
          </div>

          {/* Static dual-handle range graphic */}
          <div
            className={styles.rangeSlider}
            aria-hidden="true"
          >
            <div className={styles.rangeTrack} />

            <span
              className={`${styles.rangeHandle} ${styles.leftHandle}`}
            />

            <span
              className={`${styles.rangeHandle} ${styles.rightHandle}`}
            />
          </div>

          {/* Minimum and maximum value illustration */}
          <div className={styles.rangeInputs}>

            <div className={styles.rangeInput}>
              0
            </div>

            <span className={styles.rangeSeparator}>
              to
            </span>

            <div className={styles.rangeInput}>
              200
            </div>

          </div>
        </div>
      </div>
    </Reveal>
  );
}

/* =====================================
   Reusable attribute group
===================================== */

function AttributeGroup({
  title,
  attributes,
}: {
  title: string;
  attributes: string[];
}) {
  return (
    <div className={styles.attributeGroup}>

      <div className={styles.attributeHeading}>
        <span>{title}</span>

        <ChevronDown
          className={styles.chevron}
          strokeWidth={1.5}
        />
      </div>

      <div className={styles.attributeList}>

        {attributes.map((attribute) => (
          <div
            key={attribute}
            className={styles.attributeRow}
          >
            <span>{attribute}</span>

            <ChevronDown
              className={styles.chevron}
              strokeWidth={1.5}
            />
          </div>
        ))}

      </div>
    </div>
  );
}

/* =====================================
   Panel 03 — Configurable attributes
===================================== */

function AttributesPanel() {
  return (
    <Reveal
      as="article"
      variant="right"
      delay={200}
      className={`${styles.panelGroup} ${styles.attributesGroup}`}
    >

      {/* Floating admin configuration annotation */}
      <div className={styles.annotation}>

        <span className={styles.annotationLabel}>
          Admin-defined labels &amp; values
        </span>

        <svg
          className={styles.annotationConnector}
          viewBox="0 0 50 165"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M 0 3
               H 18
               Q 36 3 36 21
               V 143
               Q 36 160 20 160
               H 12"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />

          <circle
            cx="12"
            cy="160"
            r="3.5"
            fill="currentColor"
          />
        </svg>

      </div>

      <PanelTitle
        number="03"
        title="Configurable attributes"
      />

      <div
        className={`${styles.panel} ${styles.attributesPanel}`}
      >

        <AttributeGroup
          title="Category A"
          attributes={["Material", "Size", "Type"]}
        />

        <AttributeGroup
          title="Category B"
          attributes={["Pack size", "Quantity", "Format"]}
        />

      </div>
    </Reveal>
  );
}

/* =====================================
   Main section
===================================== */

export default function DynamicCatalogue() {
  return (
    <section
      className={styles.section}
      aria-labelledby="catalogue-heading"
    >
      <div className={styles.container}>

        {/* Editorial section header */}
        <header className={styles.header}>

          <span className={styles.bigNumber} aria-hidden="true">02</span>

          <div className={styles.headingGroup}>
            <span className={styles.eyebrow}>
              02 / Dynamic Catalogue
            </span>

            <Reveal
              as="h2"
              className={styles.heading}
              id="catalogue-heading"
              delay={80}
            >
              <span>A catalogue</span>

              <span className={styles.headingAccent}>
                that adapts.
              </span>
            </Reveal>
          </div>

          <Reveal as="div" delay={160} className={styles.introduction}>
            <p>
              Different categories have different attributes.
              One configurable system keeps the interface
              consistent.
            </p>
          </Reveal>

        </header>

        {/* Three interface panels */}
        <div className={styles.panelsGrid}>

          <TaxonomyPanel />

          <SharedControlsPanel />

          <AttributesPanel />

        </div>

        {/* Bottom editorial caption */}
        <Reveal as="footer" variant="fade" className={styles.footer}>

          <span
            className={styles.footerLine}
            aria-hidden="true"
          />

          <p className={styles.footerText}>
            A centrally managed taxonomy and attribute
            schema, presented through consistent UI
            components.
          </p>

        </Reveal>

      </div>
    </section>
  );
}
