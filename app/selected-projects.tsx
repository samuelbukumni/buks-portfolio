import ProjectCard from "./project-card";
import Image from "next/image";
import styles from "./projects.module.css";

const notes = [
  {
    id: "project-unhook",
    name: "Unhook",
    status: "Shipped · Hackathon",
    topic: "Subscription tracker",
    question: "What if no free trial ever renewed behind your back?",
    description:
      "Built solo for the Meta Global AI Developer Hackathon. Paste a receipt and Meta’s Muse Spark extracts price, billing cycle, and trial end dates—saved locally in the browser.",
    detail: "Next.js · TypeScript · Meta Model API · localStorage",
    href: "https://github.com/samuelbukumni/unhook",
    linkLabel: "View Unhook on GitHub",
  },
  {
    id: "project-samuel",
    name: "S.A.M.U.E.L.",
    status: "Experiment",
    topic: "Offline assistant",
    question: "How far can a local assistant go on 4GB of RAM?",
    description:
      "A Python & PyQt6 voice assistant built for my Linux Mint Dell Latitude—offline Vosk speech, Piper TTS, Wikipedia study notes, and system telemetry.",
    detail: "Python · PyQt6 · Vosk · Piper · psutil",
    href: "https://github.com/samuelbukumni/samuel-assistant",
    linkLabel: "View S.A.M.U.E.L. on GitHub",
  },
  {
    id: "project-synapse",
    name: "SYNAPSE",
    status: "Experiment",
    topic: "Model discussions",
    question: "What happens when AI models disagree?",
    description:
      "Models answer independently, critique each other, and revise without forced consensus—logging every shift in reasoning.",
    detail: "Python · OpenRouter · Transcript logging",
  },
];

export default function SelectedProjects() {
  return (
    <section id="work" className={styles.work} aria-labelledby="work-title">
      <header className={styles.heading}>
        <div>
          <p className="section-index">Projects</p>
          <h2 id="work-title">
            Selected<br />projects.
          </h2>
        </div>
        <p>
          One flagship build, one shipped hackathon tool,<br />and two ongoing AI experiments.
        </p>
      </header>
      <div className={styles.gallery}>
        <article id="project-middleman" className={styles.middleman}>
          <figure className={styles.capture}>
            <Image
              src="/images/middleman-waitlist.jpg"
              alt="The Middleman public waitlist page, captured in October 2026"
              width={1348}
              height={926}
              sizes="(max-width:800px) 90vw, 55vw"
            />
            <figcaption>The public waitlist · October 2026</figcaption>
          </figure>
          <div className={styles.productCopy}>
            <p className={styles.status}>Main build · Venture Built Club cohort · In development</p>
            <h3>The Middleman</h3>
            <p className={styles.lead}>
              Buy digital products with optional creator customization—without blind trust.
            </p>
            <p>
              Pitched inside the Venture Built Club cohort. A Nigeria-first marketplace spanning UI,
              Supabase auth/RLS, admin review, and audited checkout boundaries—with purchases paused
              until payout holds are verified.
            </p>
            <p className={styles.stack}>Next.js · TypeScript · Supabase · Vercel</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem 1.5rem" }}>
              <a
                className="text-link"
                href="https://www.themiddleman.com.ng"
                target="_blank"
                rel="noreferrer"
              >
                Visit The Middleman
              </a>
              <a className="text-link" href="#wrapped-built">
                See Venture Built pitch photos
              </a>
            </div>
          </div>
        </article>
        <div className={styles.notes}>
          {notes.map((project) => (
            <ProjectCard key={project.id} id={project.id}>
              <div className={styles.noteFace}>
                <div className={styles.noteHeader}>
                  <span>{project.topic}</span>
                  <span>{project.status}</span>
                </div>
                <h3>{project.name}</h3>
                <p className={styles.question}>{project.question}</p>
              </div>
              <div className={styles.noteBody}>
                <p>{project.description}</p>
                <p className={styles.stack}>{project.detail}</p>
                {project.href ? (
                  <a
                    className="text-link"
                    href={project.href}
                    target="_blank"
                    rel="noreferrer"
                  >
                    {project.linkLabel}
                  </a>
                ) : null}
              </div>
            </ProjectCard>
          ))}
        </div>
      </div>
    </section>
  );
}
