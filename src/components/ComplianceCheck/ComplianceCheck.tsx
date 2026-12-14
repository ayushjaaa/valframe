import {
  FileCheck2,
  FileX2,
  ShieldCheck,
} from "lucide-react";

import { Reveal } from "@/components/motion";
import styles from "./ComplianceCheck.module.css";

const steps = [
  "Business info",
  "Contact details",
  "Business type",
  "Tax ID",
  "Licence upload",
  "Billing address",
  "Review & submit",
];

export default function ComplianceCheck() {
  return (
    <section
      className={styles.section}
      aria-labelledby="compliance-heading"
    >
      <div className={styles.container}>

        <header className={styles.header}>
          <span className={styles.bigNumber} aria-hidden="true">04</span>

          <div className={styles.headingGroup}>
            <span className={styles.eyebrow}>
              04 / Account Verification
            </span>

            <Reveal as="h2" id="compliance-heading" delay={80} className={styles.heading}>
              <span>A real compliance check,</span>
              <span className={styles.headingAccent}>not a checkbox.</span>
            </Reveal>
          </div>

          <Reveal as="p" delay={160} className={styles.introduction}>
            New wholesale accounts go through a 7-step application,
            including a business licence upload that&apos;s verified by
            sniffing the file&apos;s actual byte signature — not just its
            extension or MIME type.
          </Reveal>
        </header>

        {/* 7-step application stepper */}
        <div className={styles.stepper}>
          {steps.map((step, index) => {
            const isLicenceStep = index === 4;

            return (
              <Reveal as="div" key={step} delay={index * 60} className={styles.stepItem}>
                <div
                  className={`${styles.stepCircle} ${
                    isLicenceStep ? styles.stepCircleActive : ""
                  }`}
                >
                  {index + 1}
                </div>

                <span
                  className={`${styles.stepLabel} ${
                    isLicenceStep ? styles.stepLabelActive : ""
                  }`}
                >
                  {step}
                </span>

                {index !== steps.length - 1 && (
                  <span className={styles.stepConnector} aria-hidden="true" />
                )}
              </Reveal>
            );
          })}
        </div>

        {/* Byte-signature verification illustration */}
        <Reveal as="div" variant="zoom" delay={420} className={styles.verificationPanel}>

          <div className={styles.verificationHeader}>
            <ShieldCheck className={styles.verificationIcon} strokeWidth={1.6} />
            <h3 className={styles.verificationTitle}>
              Byte-signature verification
            </h3>
          </div>

          <div className={styles.fileRows}>

            <div className={`${styles.fileRow} ${styles.fileRowPass}`}>
              <FileCheck2 className={styles.fileIcon} strokeWidth={1.6} />

              <div className={styles.fileDetails}>
                <span className={styles.fileName}>business-licence.pdf</span>
                <span className={styles.fileMeta}>
                  Extension: <code>.pdf</code> &middot; Byte signature:{" "}
                  <code>%PDF-1.7</code>
                </span>
              </div>

              <span className={styles.fileStatus}>Verified</span>
            </div>

            <div className={`${styles.fileRow} ${styles.fileRowFail}`}>
              <FileX2 className={styles.fileIcon} strokeWidth={1.6} />

              <div className={styles.fileDetails}>
                <span className={styles.fileName}>renamed-fake.pdf</span>
                <span className={styles.fileMeta}>
                  Extension: <code>.pdf</code> &middot; Byte signature:{" "}
                  <code>MZ (executable)</code>
                </span>
              </div>

              <span className={styles.fileStatus}>Rejected</span>
            </div>

          </div>

          <p className={styles.verificationNote}>
            A renamed executable passes every extension and MIME-type
            check a standard form runs — the byte signature is the only
            thing that doesn&apos;t lie.
          </p>

        </Reveal>

      </div>
    </section>
  );
}
