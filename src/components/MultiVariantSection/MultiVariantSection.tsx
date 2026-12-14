import {
  Check,
  Plus,
  Minus,
  ChevronLeft,
  ChevronRight,
  ImageIcon,
} from "lucide-react";

import { Reveal } from "@/components/motion";
import styles from "./MultiVariantSection.module.css";

const variants = [
  { name: "Variant A", quantity: 2, available: true },
  { name: "Variant B", quantity: 1, available: true },
  { name: "Variant C", quantity: 0, available: true },
  { name: "Variant D", quantity: 0, available: false },
  { name: "Variant E", quantity: 0, available: false },
  { name: "Variant F", quantity: 0, available: true },
  { name: "Variant G", quantity: 0, available: true },
  { name: "Variant H", quantity: 0, available: false },
];

type Variant = (typeof variants)[number];

function VariantCard({ variant }: { variant: Variant }) {
  const selected = variant.quantity > 0;

  return (
    <div
      className={[
        styles.variantCard,
        selected ? styles.selectedCard : "",
        !variant.available ? styles.unavailableCard : "",
      ].join(" ")}
    >
      {selected && (
        <span className={styles.selectedIndicator}>
          <Check size={10} strokeWidth={2.5} />
        </span>
      )}

      <span className={styles.variantName}>
        {variant.name}
      </span>

      <div className={styles.variantCounter}>
        <span className={styles.counterIcon}>
          <Minus strokeWidth={1.7} />
        </span>

        <span className={styles.quantity}>
          {variant.quantity}
        </span>

        <span className={styles.counterIcon}>
          <Plus strokeWidth={1.7} />
        </span>
      </div>
    </div>
  );
}

export default function MultiVariantSection() {
  const selectedVariants = variants.filter(
    (variant) => variant.quantity > 0
  );

  const totalQuantity = selectedVariants.reduce(
    (total, variant) => total + variant.quantity,
    0
  );

  return (
    <section className={styles.section}>
      <div className={styles.container}>

        {/* Editorial section heading */}
        <header className={styles.header}>
          <span className={styles.bigNumber} aria-hidden="true">03</span>

          <div className={styles.headingGroup}>
            <span className={styles.eyebrow}>
              03 / MULTI-VARIANT UX
            </span>

            <Reveal as="h2" id="multi-variant-heading" delay={80} className={styles.heading}>
              <span>31 variants.</span>
              <span className={styles.headingAccent}>
                One unified interface.
              </span>
            </Reveal>
          </div>

          <Reveal as="p" delay={160} className={styles.introduction}>
            A structured interface for complex product
            data, independent variant states and
            consistent availability information.
          </Reveal>
        </header>

        {/* Main interface illustration */}
        <figure className={styles.interfaceStage}>

          <Reveal as="div" variant="zoom" delay={120} className={styles.browser}>

            {/* Browser chrome */}
            <div className={styles.browserHeader}>
              <div className={styles.browserDots}>
                <span />
                <span />
                <span />
              </div>

              <div className={styles.browserAddress}>
                Gemini Distribution
              </div>
            </div>

            {/* Product interface */}
            <div className={styles.productLayout}>

              {/* Left: Product image area */}
              <div className={styles.gallery}>
                <div className={styles.galleryImage}>
                  <div className={styles.flavourSwatches} aria-hidden="true">
                    <span className={styles.swatchA} />
                    <span className={styles.swatchB} />
                    <span className={styles.swatchC} />
                  </div>
                  <span>Product imagery</span>
                </div>

                <span
                  className={`${styles.galleryArrow} ${styles.leftArrow}`}
                >
                  <ChevronLeft strokeWidth={1.7} />
                </span>

                <span
                  className={`${styles.galleryArrow} ${styles.rightArrow}`}
                >
                  <ChevronRight strokeWidth={1.7} />
                </span>

                <span className={styles.galleryCaption}>
                  Product gallery
                </span>
              </div>

              {/* Right: Product information */}
              <div className={styles.productInformation}>

                <div className={styles.statusBadges}>
                  <span className={styles.categoryBadge}>
                    Product record
                  </span>

                  <span className={styles.stockBadge}>
                    In stock
                  </span>
                </div>

                <h3 className={styles.productTitle}>
                  Multi-variant product
                </h3>

                <div className={styles.quantityRow}>
                  <p>
                    Quantity for{" "}
                    <strong>Variant A</strong>
                  </p>

                  <div className={styles.mainCounter}>
                    <span className={styles.minusCircle}>
                      <Minus strokeWidth={1.5} />
                    </span>

                    <span className={styles.mainQuantity}>
                      2
                    </span>

                    <span className={styles.plusCircle}>
                      <Plus strokeWidth={1.5} />
                    </span>
                  </div>
                </div>

                <div className={styles.divider} />

                {/* Variant header and status labels */}
                <div className={styles.variantHeader}>
                  <h4>31 variants available</h4>

                  <div className={styles.filterGroup}>
                    <span className={styles.activeFilter}>
                      All
                    </span>

                    <span className={styles.filter}>
                      In stock
                    </span>
                  </div>
                </div>

                {/* Two-column variant grid */}
                <div className={styles.variantGridWrapper}>
                  <div className={styles.variantGrid}>
                    {variants.map((variant) => (
                      <VariantCard
                        key={variant.name}
                        variant={variant}
                      />
                    ))}
                  </div>

                  <div className={styles.scrollTrack}>
                    <span />
                  </div>
                </div>

              </div>
            </div>

            {/* Persistent summary illustration */}
            <div className={styles.summaryBar}>
              <div className={styles.summaryLeft}>

                <div className={styles.summaryThumbnail}>
                  <ImageIcon strokeWidth={1} />
                </div>

                <div className={styles.summaryInformation}>
                  <h4>Multi-variant product</h4>

                  <div className={styles.selectedChips}>
                    {selectedVariants.map((variant) => (
                      <span
                        key={variant.name}
                        className={styles.selectedChip}
                      >
                        {variant.name} × {variant.quantity}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className={styles.summaryRight}>
                <span className={styles.summaryCount}>
                  {totalQuantity} selected
                </span>

                <span className={styles.summaryBadge}>
                  Selection summary
                </span>
              </div>
            </div>
          </Reveal>

          <figcaption className={styles.figureCaption}>
            Illustrative representation of the
            multi-variant interface.
          </figcaption>

        </figure>

        {/* Design decision explanations */}
        <div className={styles.designNotes}>

          <Reveal as="article" delay={0} className={styles.note}>
            <span>01 /</span>
            <h3>Independent quantities</h3>
            <p>
              Each variant has its own visible
              quantity state.
            </p>
          </Reveal>

          <Reveal as="article" delay={90} className={styles.note}>
            <span>02 /</span>
            <h3>Clear availability</h3>
            <p>
              Selected and unavailable entries
              use distinct visual treatments.
            </p>
          </Reveal>

          <Reveal as="article" delay={180} className={styles.note}>
            <span>03 /</span>
            <h3>Persistent summary</h3>
            <p>
              Selected variants remain visible
              within a centralized summary.
            </p>
          </Reveal>

        </div>
      </div>
    </section>
  );
}
