import Reveal from "./Reveal";
import styles from "./Approach.module.css";

/**
 * Describes the research strategy shift and core principles.
 */
export default function Approach() {
  return (
    <section className={`section ${styles.section}`} id="approach">
      <div className={`container ${styles.layout}`}>
        <Reveal>
          <p className="section-label">Research strategy</p>
          <h2 className="section-title">Going deeper than broad industry lists</h2>
          <p className="section-lead">
            Earlier work focused on large industries and very large companies.
            Feedback was clear: we need factory-level evidence, smaller
            manufacturers in the mix, and a tighter link from research to
            outbound sales.
          </p>
        </Reveal>

        <Reveal delayClass="reveal-delay-1">
          <div className={styles.shift}>
            <div className={`${styles.panel} ${styles.was}`}>
              <h3>Previous limitations</h3>
              <ul>
                <li>Broad industries without deep plant operations</li>
                <li>Major companies listed without process detail</li>
                <li>Use cases assumed without confirming manual work</li>
                <li>Over-focus on enterprises above ~$10B revenue</li>
              </ul>
            </div>
            <div className={`${styles.panel} ${styles.now}`}>
              <h3>What we do now</h3>
              <ul>
                <li>Investigate specific sub-industries and workflows</li>
                <li>Validate factory-floor tasks with visual evidence</li>
                <li>Separate verified facts from hypotheses</li>
                <li>Prioritize strong robotics fit over company size</li>
              </ul>
            </div>
          </div>
        </Reveal>

        <Reveal delayClass="reveal-delay-2">
          <div className={styles.principles}>
            <article className={styles.principle}>
              <strong>Opportunity over size</strong>
              <p>
                A $50M or $200M manufacturer can be a better robotics customer
                than a $20B enterprise if the factory problem is clear.
              </p>
            </article>
            <article className={styles.principle}>
              <strong>Evidence-backed claims</strong>
              <p>
                We label findings as verified, likely, hypothesis, unknown, or
                pending — and never invent private financials or plant facts.
              </p>
            </article>
            <article className={styles.principle}>
              <strong>Sales-ready research</strong>
              <p>
                Every shortlist should connect to buyer personas, Coldloop
                prospecting, and specific outreach angles.
              </p>
            </article>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
