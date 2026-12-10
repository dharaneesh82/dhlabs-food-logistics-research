import styles from "./Footer.module.css";

/**
 * Site footer with brand and research context.
 */
export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div>
          <p className={styles.brand}>DHLabs</p>
          <p className={styles.tag}>
            Industrial robotics research for US Food &amp; Beverage
            manufacturing — evidence first, deployments that solve real floor
            problems.
          </p>
        </div>
        <p className={styles.meta}>
          Internal research preview · Ready for Vercel deployment
        </p>
      </div>
    </footer>
  );
}
