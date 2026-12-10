import Reveal from "./Reveal";
import styles from "./Prospects.module.css";

const RANGES = [
  { label: "Below $100M", note: "Priority scan" },
  { label: "$100M–$250M", note: "Priority scan" },
  { label: "$250M–$500M", note: "Priority scan" },
  { label: "$500M–$1B", note: "Priority scan" },
  { label: "$1B–$5B", note: "When operations fit" },
  { label: "Above $5B", note: "Only with strong reason" },
];

const SIGNALS = [
  "Repetitive manual operations",
  "High labour requirements and multi-shift production",
  "Physically demanding or ergonomically risky tasks",
  "Repeated loading, unloading, sorting, packing, or palletizing",
  "Limited automation in a specific production area",
  "Clear financial reason and willingness to invest",
];

/**
 * Explains the mid-market prospect strategy.
 */
export default function Prospects() {
  return (
    <section className="section" id="prospects">
      <div className={`container ${styles.layout}`}>
        <Reveal>
          <p className="section-label">Who we target</p>
          <h2 className="section-title">Smaller and mid-sized manufacturers matter</h2>
          <p className="section-lead">
            Revenue alone never proves buying ability. We look for companies with
            the strongest automation opportunities and realistic project
            potential — especially below $1B annual revenue.
          </p>
          <ul className={styles.ranges}>
            {RANGES.map((range) => (
              <li key={range.label}>
                <strong>{range.label}</strong>
                <span>{range.note}</span>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delayClass="reveal-delay-1">
          <div className={styles.signals}>
            <h3>Signals of a strong robotics prospect</h3>
            <ul>
              {SIGNALS.map((signal) => (
                <li key={signal}>{signal}</li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
