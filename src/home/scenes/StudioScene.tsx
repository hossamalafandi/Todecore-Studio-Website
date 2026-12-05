import styles from "./StudioScene.module.css";

/**
 * The studio statement, type only: centred in the scene, with the studio copy
 * beneath it. No ring, no pinned sequence.
 */
export function StudioScene() {
  return (
    <section id="studio" className={styles.studio}>
      <div className={styles.inner}>
        <div className={styles.top}>
          <p className="section-index">01 / Studio</p>
          <p className={styles.note}>
            Architecture / Interiors / Visualization
            <br />
            Technical delivery
          </p>
        </div>

        <div className={styles.center}>
          <h2 className={styles.statement}>
            The essential,
            <br />
            designed in full.
          </h2>

          <div className={styles.copy}>
            <p>
              TODECORE is an architecture and design studio working across
              buildings, interiors and visualization. We develop each project from
              the first idea through technical resolution, keeping the architecture,
              the material palette and the experience of the space in one continuous
              line.
            </p>
            <p>
              Our work is rooted in clarity: a strong spatial idea, a precise
              material language, and drawings that can be built.
            </p>
          </div>
        </div>

        <p className={styles.edge} aria-hidden="true">
          The practice / 2026
        </p>
      </div>
    </section>
  );
}
