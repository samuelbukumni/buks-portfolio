import RevealMotion from "./reveal-motion";
import Terminal from "./terminal";
import BuildLog from "./build-log";
import SelectedProjects from "./selected-projects";
import Contact from "./contact";
import HomeHero from "./home-hero";
import CredentialsCommunity from "./credentials-community";
import StoryDisclosure from "./story-disclosure";
import styles from "./home.module.css";

export default function HomepageNarrative() {
  return (
    <main id="main">
      <RevealMotion />
      <HomeHero />
      <SelectedProjects />
      <section className={styles.story} id="story" aria-labelledby="story-title">
        <div>
          <p className="section-index">A little background</p>
          <h2 id="story-title" className={styles.storyMeet}>
            <span className={styles.meetLeft}>Behind</span>{" "}
            <span className={styles.meetRight}>the work.</span>
          </h2>
          <a className="text-link" href="/resume/Samuel-Oguntona-Resume-Public.pdf" download>
            Download my résumé (PDF)
          </a>
        </div>
        <StoryDisclosure />
      </section>
      <div className={styles.learning}>
        <CredentialsCommunity />
      </div>
      <Terminal />
      <BuildLog />
      <Contact />
    </main>
  );
}
