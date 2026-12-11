import Image from "next/image";
import { Plus_Jakarta_Sans } from "next/font/google";
import { HandprintTrail } from "./HandprintTrail";
import styles from "./OurProgram.module.css";

// The real typeface used across the Kiddos landing page in Figma (node 464:11913):
// Plus Jakarta Sans, Regular through ExtraBold.
const pjs = Plus_Jakarta_Sans({ weight: ["400", "500", "600", "700", "800"], subsets: ["latin"] });

const steps = [
  {
    title: "Animated First Lessons",
    activity: "Every lesson opens with an animated buddy who turns the topic into a short story, so reading and numbers feel like an adventure, not homework.",
    outcome: "Children build early reading and number skills, and look forward to starting the next lesson.",
  },
  {
    title: "Fun Mini-Games",
    activity: "After each lesson, a quick mini-game has children replay what they just learned in a playful, low-pressure way.",
    outcome: "Children retain lessons longer and strengthen the skill through repetition that doesn't feel repetitive.",
  },
  {
    title: "Audio-Guided Adventures",
    activity: "Narrated audio journeys let children work through a lesson on their own, at their own pace, without needing a parent to read along.",
    outcome: "Children build independence, listening comprehension, and confidence working things out themselves.",
  },
  {
    title: "Progress & Rewards",
    activity: "Small daily milestones unlock badges and rewards, giving children a reason to come back and keep going.",
    outcome: "Children build a daily learning habit and take ownership of their own progress.",
  },
  {
    title: "Creative Projects",
    activity: "Children take what they've learned and turn it into their own drawing, story, or mini-project to share.",
    outcome: "Children build creativity, self-expression, and pride in what they've made.",
  },
];

export default function OurProgram() {
  return (
    <section className={`${styles.section} ${pjs.className}`} aria-labelledby="program-heading">
      <HandprintTrail>
      <div className={styles.container}>
        <header className={styles.header}>
          <span className={styles.wordmark}>
            <svg viewBox="0 0 24 24" aria-hidden>
              <path d="M12 0c.6 3.6 1.2 5.7 2.3 7.1 1.4 1.8 3.5 2.5 7.1 2.9-3.6.6-5.7 1.2-7.1 2.3-1.8 1.4-2.5 3.5-2.9 7.1-.6-3.6-1.2-5.7-2.3-7.1C7.7 10.9 5.6 10.2 2 9.8c3.6-.4 5.7-1.1 7.1-2.3C10.9 6.1 11.6 3.9 12 0Z" />
            </svg>
            Kiddos
          </span>
          <h2 id="program-heading">How Kiddos Works</h2>
          <p>Five simple steps that turn screen time into real learning.</p>
        </header>

        <div className={styles.program}>
          <ol className={styles.grid} role="list">
            {steps.map((step, index) => (
              <li key={step.title} className={styles.card}>
                <span className={styles.number} aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3>{step.title}</h3>
                <p>
                  <strong>What we do:</strong> {step.activity}
                </p>
                <p>
                  <strong>What children learn:</strong> {step.outcome}
                </p>
              </li>
            ))}
            <li className={styles.portraitSlot} aria-hidden="true">
              <div className={styles.portrait}>
                <Image
                  src="/img/case-study/program-child-v2.png"
                  alt=""
                  fill
                  sizes="(max-width: 760px) 240px, (max-width: 1200px) 28vw, 300px"
                />
              </div>
            </li>
          </ol>

          <div className={styles.summary}>
            <h3>Why parents love it</h3>
            <p>
              Children build real reading and number skills, grow more independent, and form a daily habit of coming
              back for more — all through a story they actually want to finish.
            </p>
          </div>
        </div>
      </div>
      </HandprintTrail>
    </section>
  );
}
