import Image from "next/image";
import ProjectCard from "./project-card";
import styles from "./projects.module.css";

interface ProjectNote {
  id: string;
  name: string;
  status: string;
  topic: string;
  question: string;
  description: string;
  detail: string;
  href?: string;
  linkLabel?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
}

const notes: ProjectNote[] = [
  {
    id: "project-campusshift",
    name: "CampusShift",
    status: "Shipped · Team Xception · 19/20",
    topic: "Builders Jam 2026",
    question: "How do students take campus gigs with protected milestone pay?",
    description:
      "Built by Team Xception (@Deri_nxo, @OlawaleEmm79273, Samuel Oguntona) for Builders Jam 2026 with Vercel, Neon PostgreSQL, and Novac Payment API escrow integration. Scored 19/20 on campus market relevance and earned the highest presentation score.",
    detail: "Vercel · Neon PostgreSQL · Novac Payment API",
    href: "https://campusshift.vercel.app",
    linkLabel: "Visit CampusShift ↗",
    secondaryHref: "https://x.com/bukssamuel25/status/2135011432953442695?a=Be4WNgzAmGNzoQuOKp4&s=20",
    secondaryLabel: "Read launch thread ↗",
  },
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
    linkLabel: "View Unhook on GitHub ↗",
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
    linkLabel: "View S.A.M.U.E.L. on GitHub ↗",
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
  {
    id: "project-refyne",
    name: "Refyne",
    status: "Live · Dec 2026",
    topic: "Retail web app",
    question: "Production retail storefront deployed on Cloudflare Pages.",
    description: "Live retail web application deployed and served on Cloudflare Pages.",
    detail: "Cloudflare Pages · Private repository",
    href: "https://hellouneemo.com/",
    linkLabel: "Visit hellouneemo.com ↗",
  },
];

function renderLinkLabel(label?: string) {
  if (!label) return null;
  if (label.endsWith(" ↗")) {
    return (
      <>
        <span>{label.slice(0, -2)}</span>
        <span className="link-arrow" data-dir="ne" aria-hidden="true">
          ↗
        </span>
      </>
    );
  }
  if (label.endsWith(" ↓")) {
    return (
      <>
        <span>{label.slice(0, -2)}</span>
        <span className="link-arrow" data-dir="down" aria-hidden="true">
          ↓
        </span>
      </>
    );
  }
  return label;
}

export default function SelectedProjects() {
  return (
    <section id="work" className={styles.work} aria-labelledby="work-title">
      <header className={styles.heading}>
        <div>
          <p className="section-index">Projects</p>
          <h2 id="work-title">Selected projects.</h2>
        </div>
        <p className={styles.headingLead}>
          Flagship marketplace in development, two hackathon builds, AI &amp; Linux experiments,
          and a live Cloudflare Pages web app.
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
              sizes="(max-width:750px) 92vw, 46vw"
            />
            <figcaption>Public waitlist capture · October 2026</figcaption>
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
            <div className={styles.cardLinks}>
              <a
                className="text-link"
                href="https://www.themiddleman.com.ng"
                target="_blank"
                rel="noreferrer"
              >
                {renderLinkLabel("Visit The Middleman ↗")}
              </a>
              <a className="text-link" href="#wrapped-built">
                {renderLinkLabel("Venture Built pitch notes ↓")}
              </a>
            </div>
          </div>
        </article>
        <div className={styles.notes}>
          {notes.map((project) => (
            <ProjectCard key={project.id} id={project.id}>
              <div className={styles.noteFace}>
                <div className={styles.noteHeader}>
                  <span className={styles.noteTopic}>{project.topic}</span>
                  <span className={styles.noteStatus}>{project.status}</span>
                </div>
                <h3>{project.name}</h3>
                <p className={styles.question}>{project.question}</p>
              </div>
              <div className={styles.noteBody}>
                <p>{project.description}</p>
                <p className={styles.stack}>{project.detail}</p>
                {project.href || project.secondaryHref ? (
                  <div className={styles.cardLinks}>
                    {project.href ? (
                      <a
                        className="text-link"
                        href={project.href}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {renderLinkLabel(project.linkLabel)}
                      </a>
                    ) : null}
                    {project.secondaryHref ? (
                      <a
                        className="text-link"
                        href={project.secondaryHref}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {renderLinkLabel(project.secondaryLabel)}
                      </a>
                    ) : null}
                  </div>
                ) : null}
              </div>
            </ProjectCard>
          ))}
        </div>
      </div>
    </section>
  );
}
