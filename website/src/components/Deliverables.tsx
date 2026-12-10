import Reveal from "./Reveal";
import styles from "./Deliverables.module.css";

const DELIVERABLES = [
  {
    title: "Food & Beverage overview",
    text: "Landscape of US F&B manufacturing and relevant sub-industries.",
  },
  {
    title: "Six sub-industry reports",
    text: "Separate deep research packs for each candidate market.",
  },
  {
    title: "Process & robotics mapping",
    text: "Human tasks, machinery, automation gaps, and proposed robot cells.",
  },
  {
    title: "US company & plant database",
    text: "Manufacturers with plant locations, including firms below $1B revenue.",
  },
  {
    title: "Evidence library",
    text: "Sources, factory videos, plant tours, and supporting materials.",
  },
  {
    title: "Opportunity scoring",
    text: "Transparent scoring for sub-industries and plant-level opportunities.",
  },
  {
    title: "Coldloop prospecting plan",
    text: "Coverage, contacts, personas, and campaign readiness assessment.",
  },
  {
    title: "Top three recommendations",
    text: "Clear shortlist of sub-industries DHLabs should pursue first.",
  },
  {
    title: "Outreach campaign proposals",
    text: "Target profiles, messaging angles, and meeting objectives per market.",
  },
];

/**
 * Lists the nine research deliverables.
 */
export default function Deliverables() {
  return (
    <section className={`section ${styles.section}`} id="deliverables">
      <div className="container">
        <Reveal>
          <p className="section-label">Research outputs</p>
          <h2 className="section-title">Nine deliverables that feed sales</h2>
          <p className="section-lead">
            The work product is built for commercial action — from plant evidence
            to outbound campaigns — not for generic market summaries.
          </p>
        </Reveal>

        <div className={styles.grid}>
          {DELIVERABLES.map((item, index) => (
            <Reveal
              key={item.title}
              delayClass={`reveal-delay-${Math.min((index % 3) + 1, 3)}`}
            >
              <article className={styles.card}>
                <p className={styles.num}>
                  Deliverable {String(index + 1).padStart(2, "0")}
                </p>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
