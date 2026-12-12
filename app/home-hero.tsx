import HeroPortrait from "./hero-portrait";
import WorkStrip from "./work-strip";
import styles from "./home-hero.module.css";

export default function HomeHero() {
  return (
    <>
      <section className={styles.hero} aria-labelledby="hero-title">
        <div className={styles.inner}>
          <div className={styles.copy}>
            <p className={styles.hello}>Hello, I’m</p>
            <h1 id="hero-title">
              Samuel<br />
              <span>Oguntona.</span>
            </h1>
            <p className={styles.role}>I build software and investigate how it works.</p>
            <p className={styles.support}>
              Building The Middleman (pitched at Venture Built Club), shipping AI tools like
              Unhook, and learning Linux, cloud, and systems from the ground up.
            </p>
            <div className={styles.heroLinks}>
              <a className={styles.cta} href="#work">
                See my projects
              </a>
              <a className={styles.ctaSecondary} href="#build-log">
                2026 Wrapped
              </a>
            </div>
          </div>
          <HeroPortrait />
        </div>
      </section>
      <div className={styles.bench}>
        <WorkStrip />
      </div>
    </>
  );
}
