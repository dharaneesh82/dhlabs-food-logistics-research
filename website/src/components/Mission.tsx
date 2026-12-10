import Reveal from "./Reveal";
import styles from "./Mission.module.css";

const STEPS = [
  "Understand how a factory currently operates",
  "Study the complete manufacturing workflow",
  "Identify tasks still performed manually",
  "Map existing automation and remaining gaps",
  "Determine where robotic arms can realistically help",
  "Simulate the proposed robotic work cell",
  "Deploy a suitable robotic solution on the floor",
  "Measure gains in productivity, safety, and efficiency",
];

/**
 * Explains what DHLabs does and the deployment path.
 */
export default function Mission() {
  return (
    <section className={`section ${styles.section}`} id="mission">
      <div className={`container ${styles.grid}`}>
        <Reveal>
          <p className="section-label">Who we are</p>
          <h2 className="section-title">Robotics for real factory problems</h2>
          <div className={styles.copy}>
            <p className="section-lead">
              DHLabs helps manufacturers improve operations by identifying
              repetitive, labour-intensive, or physically demanding tasks and
              determining whether robotic arms can automate them.
            </p>
            <p>
              We are not simply selling software. We identify practical industrial
              robotics opportunities, validate them with evidence, and deploy
              solutions that solve real manufacturing problems.
            </p>
          </div>
        </Reveal>
        <Reveal delayClass="reveal-delay-1">
          <ol className={styles.steps}>
            {STEPS.map((step, index) => (
              <li key={step}>
                <span className={styles.num}>
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}
