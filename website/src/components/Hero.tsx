import styles from "./Hero.module.css";

/**
 * Full-bleed brand hero introducing DHLabs research focus.
 */
export default function Hero() {
  return (
    <section className={styles.hero} id="top" aria-label="DHLabs research introduction">
      <div className={styles.grid} aria-hidden="true" />
      <div className={styles.beam} aria-hidden="true" />
      <div className={`container ${styles.content}`}>
        <p className={styles.brand}>DHLabs</p>
        <h1 className={styles.headline}>
          US manufacturing robotics opportunity research
        </h1>
        <p className={styles.support}>
          Finding real factory-floor problems in Food &amp; Beverage where
          robotic arms can improve productivity, safety, and operations.
        </p>
        <div className={styles.actions}>
          <a className={styles.primary} href="#industries">
            Explore candidate industries
          </a>
          <a className={styles.secondary} href="#approach">
            See our approach
          </a>
        </div>
        <div className={styles.meta}>
          <div className={styles.metaItem}>
            <strong>Primary market</strong>
            <span>United States manufacturers</span>
          </div>
          <div className={styles.metaItem}>
            <strong>Focus sector</strong>
            <span>Food &amp; Beverage manufacturing</span>
          </div>
          <div className={styles.metaItem}>
            <strong>Priority prospects</strong>
            <span>Smaller &amp; mid-sized plants</span>
          </div>
        </div>
      </div>
    </section>
  );
}
