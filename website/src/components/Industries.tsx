import Reveal from "./Reveal";
import styles from "./Industries.module.css";

const INDUSTRIES = [
  {
    name: "Potato chips & snack manufacturing",
    detail:
      "From raw receiving and slicing through frying, seasoning, bagging, case packing, and palletizing.",
  },
  {
    name: "Beverage bottling",
    detail:
      "Soft drinks, bottled water, energy drinks, and similar lines — filling, packing, and material handling.",
  },
  {
    name: "Frozen food manufacturing",
    detail:
      "Cold-environment production, packaging, and end-of-line handling under demanding conditions.",
  },
  {
    name: "Commercial bakery",
    detail:
      "Bread, biscuits, cookies, cakes, and buns — dough handling, packing, and carton operations.",
  },
  {
    name: "Poultry processing & packaging",
    detail:
      "High-throughput processing and packaging where ergonomics and labour intensity matter.",
  },
  {
    name: "Dairy manufacturing",
    detail:
      "Milk, cheese, yogurt, and related products — processing, packing, and warehouse-facing tasks.",
  },
];

/**
 * Lists the six Food & Beverage research candidates.
 */
export default function Industries() {
  return (
    <section className={`section ${styles.section}`} id="industries">
      <div className="container">
        <Reveal>
          <div className={styles.intro}>
            <p className="section-label">Candidate markets</p>
            <h2 className="section-title">Six Food &amp; Beverage sub-industries under review</h2>
            <p className="section-lead">
              These are research candidates, not final target markets. We compare
              robotics opportunity, evidence quality, and reachable customers —
              then shortlist the strongest three.
            </p>
          </div>
        </Reveal>

        <div className={styles.grid}>
          {INDUSTRIES.map((industry, index) => (
            <Reveal
              key={industry.name}
              delayClass={`reveal-delay-${Math.min(index % 3, 3)}`}
            >
              <article className={styles.item}>
                <p className={styles.index}>
                  {String(index + 1).padStart(2, "0")}
                </p>
                <h3>{industry.name}</h3>
                <p>{industry.detail}</p>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <p className={styles.note}>
            Selection criterion: the best industry is the one with the strongest
            mix of real factory problems, robotic feasibility, commercial
            potential, and reachable decision-makers — not simply the largest
            market.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
