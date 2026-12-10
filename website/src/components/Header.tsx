import styles from "./Header.module.css";

/**
 * Top navigation for the research site.
 */
export default function Header() {
  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <a href="#top" className={styles.brand}>
          DHLabs
        </a>
        <nav className={styles.nav} aria-label="Primary">
          <a href="#approach">Approach</a>
          <a href="#industries">Industries</a>
          <a href="#method">Method</a>
          <a href="#deliverables">Deliverables</a>
          <a href="#objectives" className={styles.cta}>
            Research goals
          </a>
        </nav>
      </div>
    </header>
  );
}
