import Reveal from "./Reveal";
import styles from "./Objectives.module.css";

const OBJECTIVES = [
  "Which specific Food & Beverage sub-industries should we target?",
  "Why are those sub-industries suitable for robotic automation?",
  "What exact tasks are workers currently performing?",
  "Which tasks can realistically be automated with robotic arms?",
  "Which manufacturers have the strongest opportunities?",
  "Can we find smaller companies below $1B in annual revenue?",
  "Which specific manufacturing plants should we approach?",
  "Who are the right decision-makers?",
  "Can we identify those companies and contacts through Coldloop?",
  "What should our outbound campaigns say?",
  "What evidence can we show during sales meetings?",
  "What should DHLabs investigate during an initial factory visit?",
];

/**
 * Final research questions DHLabs must be able to answer.
 */
export default function Objectives() {
  return (
    <section className={`section ${styles.section}`} id="objectives">
      <div className="container">
        <Reveal>
          <p className="section-label">End state</p>
          <h2 className="section-title">
            From broad industry research to a focused sales strategy
          </h2>
          <p className="section-lead">
            When this research is complete, DHLabs should have clear answers to
            twelve commercial and technical questions.
          </p>
        </Reveal>

        <Reveal delayClass="reveal-delay-1">
          <ol className={styles.list}>
            {OBJECTIVES.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}
