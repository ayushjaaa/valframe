import {
  Webhook,
  Database,
  Radio,
  ArrowRight,
  ShoppingBag,
} from "lucide-react";

import styles from "./LiveInventory.module.css";

const inventoryNotes = [
  {
    number: "01",
    label: "SOURCE",
    title: "Shopify inventory",
    description:
      "Inventory changes originate from Shopify and trigger inventory update events.",
  },
  {
    number: "02",
    label: "SYNCHRONIZATION",
    title: "Dedicated data pipeline",
    description:
      "Inventory records are maintained separately through a dedicated Supabase data layer.",
  },
  {
    number: "03",
    label: "PRESENTATION",
    title: "Storefront availability",
    description:
      "The storefront displays synchronized variant-level inventory information.",
  },
];

/* =====================================
   Animated data connector
===================================== */

function DataConnector({
  label,
  delay = false,
}: {
  label: string;
  delay?: boolean;
}) {
  return (
    <div
      className={`${styles.connector} ${
        delay ? styles.connectorDelayed : ""
      }`}
    >
      <span className={styles.connectorLabel}>
        {label}
      </span>

      <div className={styles.connectorTrack}>
        <span className={styles.dataPulse} />
      </div>

      <ArrowRight
        className={styles.connectorArrow}
        strokeWidth={1.5}
        aria-hidden="true"
      />
    </div>
  );
}

/* =====================================
   Shopify brand illustration
===================================== */

function ShopifyMark() {
  return (
    <div className={styles.shopifyMark}>
      <ShoppingBag
        size={48}
        strokeWidth={1.4}
      />
      <span>S</span>
    </div>
  );
}

/* =====================================
   Supabase brand illustration
===================================== */

function SupabaseMark() {
  return (
    <svg
      viewBox="0 0 60 70"
      className={styles.supabaseMark}
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id="inventory-supabase-gradient"
          x1="0"
          y1="0"
          x2="1"
          y2="1"
        >
          <stop
            offset="0%"
            stopColor="#3ECF8E"
          />
          <stop
            offset="100%"
            stopColor="#249361"
          />
        </linearGradient>
      </defs>

      <path
        d="M34 2 L4 39 Q2 42 7 42 H29 L26 68
           L56 31 Q58 28 53 28 H31 Z"
        fill="url(#inventory-supabase-gradient)"
      />
    </svg>
  );
}

/* =====================================
   Next.js brand illustration
===================================== */

function NextMark() {
  return (
    <div className={styles.nextMark}>
      <span>N</span>
    </div>
  );
}

/* =====================================
   Main inventory section
===================================== */

export default function LiveInventory() {
  return (
    <section
      className={styles.section}
      aria-labelledby="inventory-heading"
    >
      <div className={styles.container}>

        {/* Editorial header */}
        <header className={styles.header}>

          <div className={styles.headingGroup}>
            <span className={styles.eyebrow}>
              06 / Real-time inventory
            </span>

            <h2
              id="inventory-heading"
              className={styles.heading}
            >
              <span>Stock numbers.</span>

              <span className={styles.headingAccent}>
                Not yesterday&apos;s data.
              </span>
            </h2>
          </div>

          <p className={styles.introduction}>
            A dedicated inventory pipeline keeps
            storefront availability synchronized
            with Shopify inventory updates.
          </p>

        </header>

        {/* Architecture visual */}
        <figure className={styles.architecture}>

          <div className={styles.pipeline}>

            {/* Shopify */}
            <article className={styles.systemCard}>

              <div className={styles.systemCardHeader}>
                <span className={styles.systemNumber}>
                  01
                </span>

                <Webhook
                  className={styles.systemIcon}
                  strokeWidth={1.4}
                />
              </div>

              <div className={styles.logoArea}>
                <ShopifyMark />
              </div>

              <div className={styles.systemInformation}>
                <h3>Shopify</h3>
                <p>Inventory source</p>
              </div>

              <div className={styles.systemFooter}>
                <span className={styles.statusDot} />
                <span>Inventory update events</span>
              </div>

            </article>

            {/* Shopify to Supabase */}
            <DataConnector label="Webhook" />

            {/* Supabase */}
            <article
              className={`${styles.systemCard} ${styles.featuredCard}`}
            >

              <div className={styles.systemCardHeader}>
                <span className={styles.systemNumber}>
                  02
                </span>

                <Database
                  className={styles.systemIcon}
                  strokeWidth={1.4}
                />
              </div>

              <div className={styles.logoArea}>
                <SupabaseMark />
              </div>

              <div className={styles.systemInformation}>
                <h3>Supabase</h3>
                <p>Inventory data layer</p>
              </div>

              <div className={styles.systemFooter}>
                <span className={styles.statusDot} />
                <span>Dedicated stock records</span>
              </div>

            </article>

            {/* Supabase to storefront */}
            <DataConnector
              label="Stock data"
              delay
            />

            {/* Next.js storefront */}
            <article className={styles.systemCard}>

              <div className={styles.systemCardHeader}>
                <span className={styles.systemNumber}>
                  03
                </span>

                <Radio
                  className={styles.systemIcon}
                  strokeWidth={1.4}
                />
              </div>

              <div className={styles.logoArea}>
                <NextMark />
              </div>

              <div className={styles.systemInformation}>
                <h3>Next.js</h3>
                <p>Storefront interface</p>
              </div>

              <div className={styles.systemFooter}>
                <span className={styles.statusDot} />
                <span>Variant-level availability</span>
              </div>

            </article>

          </div>

          {/* Bottom architecture bracket */}
          <div className={styles.pipelineAnnotation}>

            <div className={styles.annotationLine} />

            <span className={styles.annotationBadge}>
              <span className={styles.annotationDot} />
              Event-driven inventory pipeline
            </span>

          </div>

          <figcaption className={styles.srOnly}>
            Inventory architecture showing Shopify
            inventory events flowing into a dedicated
            Supabase data layer and the Next.js
            storefront.
          </figcaption>

        </figure>

        {/* Three engineering explanations */}
        <div className={styles.notesGrid}>

          {inventoryNotes.map((note) => (
            <article
              className={styles.note}
              key={note.number}
            >
              <span className={styles.noteLabel}>
                {note.number} / {note.label}
              </span>

              <h3>{note.title}</h3>

              <p>{note.description}</p>
            </article>
          ))}

        </div>

      </div>
    </section>
  );
}
