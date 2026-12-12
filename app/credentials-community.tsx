import styles from "./credentials.module.css";

const entries = [
  {
    label: "University",
    title: "Information Systems at OAU",
    detail: "Obafemi Awolowo University, Ile-Ife — studying how systems and people fit together.",
  },
  {
    label: "2026 Events",
    title: "Hackathons, summits & cohorts",
    detail:
      "Meta Global AI Developer Hackathon (solo), Venture Built Club, MLH Global Hack Week: Agents, and 2026 ACAI Summit.",
  },
  {
    label: "Communities",
    title: "AWS Student Builders, TESSA & ACJ",
    detail:
      "Active in AWS Student Builder Group OAU, TESSA, and the Association of Campus Journalists at OAU.",
  },
  {
    label: "Training",
    title: "Cloud, Linux & HP LIFE",
    detail:
      "AWS Cloud Practitioner Essentials (in progress), HP LIFE courses, Digital Training Academy Scholarship (2026), and AI evaluation study.",
  },
];

export default function CredentialsCommunity() {
  return (
    <section className={styles.section} id="learning" aria-labelledby="learning-title">
      <div className={styles.intro}>
        <p className="section-index">Learning &amp; community</p>
        <h2 id="learning-title">
          <span className="colour-sweep">Where I’ve been learning.</span>
        </h2>
        <p>Campus, cohorts, cloud training, and builder communities across 2026.</p>
      </div>
      <ol className={styles.timeline}>
        {entries.map((entry) => (
          <li key={entry.title}>
            <span className={styles.label}>{entry.label}</span>
            <div>
              <h3>{entry.title}</h3>
              <p>{entry.detail}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
