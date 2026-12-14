import { ArrowDown } from "lucide-react";

import { Reveal } from "@/components/motion";
import styles from "./ProjectBuilt.module.css";

const items = [
  {
    n: "01",
    title: "Menu Depth That Matches How They Shop",
    copy: "Each top-level category independently runs 2 or 3 levels deep, set per category from Shopify's admin — no code change, no redeploy.",
    target: "architecture-heading",
    targetLabel: "See Information Architecture",
  },
  {
    n: "02",
    title: "Pricing That Disappears For The Wrong Audience",
    copy: "An unapproved visitor sees the full catalogue with price fields zeroed out server-side, before the page's data ever reaches the browser — not hidden with CSS. Approved wholesale and retail accounts each see their own tier automatically.",
  },
  {
    n: "03",
    title: "A Product Page Built For Bulk Ordering",
    copy: "Each product page splits into product information up top and a dedicated flavour grid below — every flavour gets its own row with its own quantity counter, so a buyer places a multi-flavour order in one pass.",
    target: "multi-variant-heading",
    targetLabel: "See Multi-Variant UX",
  },
  {
    n: "04",
    title: "A Real Compliance Check, Not A Checkbox",
    copy: "New wholesale accounts go through a 7-step application, including a business licence upload verified by its actual byte signature — not just its extension.",
    target: "compliance-heading",
    targetLabel: "See Account Verification",
  },
  {
    n: "05",
    title: "One-Click Reorder",
    copy: "Every past order carries a Reorder button that adds every still-available line item straight back to cart, skipping anything discontinued since.",
    target: "post-order-heading",
    targetLabel: "See Customer Workspace",
  },
  {
    n: "06",
    title: "Stock Numbers That Are Actually Current",
    copy: "Live stock is routed through a separate Supabase pipeline, fed directly by Shopify's inventory webhooks — the number on the page is the real number.",
    target: "catalogue-heading",
    targetLabel: "See Dynamic Catalogue",
  },
];

type Item = (typeof items)[number];

function BuiltRow({ item, delay }: { item: Item; delay: number }) {
  const Row = (
    <>
      <span className={styles.rowNumber}>{item.n}</span>

      <div className={styles.rowText}>
        <h3 className={styles.rowTitle}>{item.title}</h3>
        <p className={styles.rowCopy}>{item.copy}</p>
      </div>

      {item.target && (
        <span className={styles.rowArrow} aria-hidden="true">
          <ArrowDown strokeWidth={1.8} />
        </span>
      )}
    </>
  );

  if (item.target) {
    return (
      <Reveal
        as="a"
        delay={delay}
        href={`#${item.target}`}
        className={styles.builtRow}
        aria-label={item.targetLabel}
      >
        {Row}
      </Reveal>
    );
  }

  return (
    <Reveal as="div" delay={delay} className={`${styles.builtRow} ${styles.builtRowStatic}`}>
      {Row}
    </Reveal>
  );
}

export default function ProjectBuilt() {
  return (
    <section className={styles.section} aria-labelledby="built-heading">
      <div className={styles.container}>
        <header className={styles.header}>
          <div className={styles.headingGroup}>
            <span className={styles.eyebrow}>What We Built</span>
            <Reveal as="h2" id="built-heading" delay={80} className={styles.heading}>
              A storefront that knows the difference.
            </Reveal>
          </div>

          <Reveal as="p" delay={160} className={styles.introduction}>
            Fully custom Next.js storefront and internal admin panel, both
            talking to Shopify&apos;s APIs directly. Click a row to jump to
            the full breakdown below.
          </Reveal>
        </header>

        <div className={styles.builtList}>
          {items.map((item, i) => (
            <BuiltRow key={item.n} item={item} delay={i * 70} />
          ))}
        </div>
      </div>
    </section>
  );
}
