import Reveal from "./Reveal";
import styles from "./Method.module.css";

const METHODS = [
  {
    letter: "A",
    title: "Industry overview",
    text: "Products, process shape, market scale, plant distribution, and growth signals from reliable sources.",
  },
  {
    letter: "B",
    title: "Complete workflow",
    text: "Factory-floor steps from raw materials to finished goods — what physically happens, not just stage names.",
  },
  {
    letter: "C",
    title: "Actual floor operations",
    text: "What workers handle, how often, how demanding it is, and whether the task is manual, partial, or automated.",
  },
  {
    letter: "D",
    title: "Automation gaps",
    text: "Existing machinery versus remaining human work — gaps between machines, bottlenecks, and variation issues.",
  },
  {
    letter: "E",
    title: "Robotic opportunities",
    text: "Exact task, object handled, install location, gripper needs, sensors, and first-deployment realism.",
  },
  {
    letter: "F",
    title: "Arm suitability",
    text: "Whether a robotic arm beats a packaging machine, conveyor, cobot, or mobile robot for that job.",
  },
  {
    letter: "G",
    title: "Commercial ROI",
    text: "Labour intensity, shifts, throughput, safety risk, and payback ranges with labelled assumptions.",
  },
];

/**
 * Research methodology sections A–G.
 */
export default function Method() {
  return (
    <section className={`section ${styles.section}`} id="method">
      <div className="container">
        <Reveal>
          <p className="section-label">How we research</p>
          <h2 className="section-title">A factory-first methodology</h2>
          <p className="section-lead">
            For every sub-industry we follow the same structure so comparisons
            stay fair, evidence stays transparent, and sales conversations stay
            specific.
          </p>
        </Reveal>

        <ul className={styles.list}>
          {METHODS.map((method, index) => (
            <Reveal
              key={method.letter}
              delayClass={`reveal-delay-${Math.min((index % 3) + 1, 3)}`}
            >
              <li className={styles.item}>
                <p className={styles.letter}>Section {method.letter}</p>
                <h3>{method.title}</h3>
                <p>{method.text}</p>
              </li>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
