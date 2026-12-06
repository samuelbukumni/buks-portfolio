"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import {
  ENGINEERING_LESSONS,
  EXPLORATION_ITEMS,
  MONTH_PULSES,
  ORBIT_STACK,
  TIMELINE_ENTRIES,
  VERIFIED_STATS,
  WRAPPED_CHAPTERS,
  type BuildCategory,
  type ExplorationItem,
} from "./build-log-data";
import { ArchitectureDiagram } from "./build-log-diagrams";
import styles from "./build-log.module.css";

const FILTER_OPTIONS: BuildCategory[] = [
  "All",
  "SHIPPED / COMPLETED",
  "IN PROGRESS",
  "EXPERIMENT / RESEARCH",
];

type ExplorationKindFilter = "All" | ExplorationItem["kind"];
const EXPLORATION_FILTERS: ExplorationKindFilter[] = [
  "All",
  "Research & Concepts",
  "Cloud & Systems",
  "Community & Events",
];

function AnimatedCount({
  value,
  active,
  reducedMotion,
}: {
  value: number;
  active: boolean;
  reducedMotion: boolean;
}) {
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    if (!active || reducedMotion) {
      setDisplay(value);
      return;
    }

    let frameId = 0;
    const duration = 760;
    const start = performance.now();
    setDisplay(0);

    const step = (now: number) => {
      const elapsed = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - elapsed, 3);
      setDisplay(Math.round(value * eased));
      if (elapsed < 1) {
        frameId = window.requestAnimationFrame(step);
      }
    };

    frameId = window.requestAnimationFrame(step);
    return () => window.cancelAnimationFrame(frameId);
  }, [active, reducedMotion, value]);

  return <>{display}</>;
}

export default function BuildLog() {
  const sectionRef = useRef<HTMLElement>(null);
  const openingRef = useRef<HTMLDivElement>(null);
  const reviewRef = useRef<HTMLDivElement>(null);
  const timelineShellRef = useRef<HTMLDivElement>(null);

  const [activeChapter, setActiveChapter] = useState<string>(WRAPPED_CHAPTERS[0].id);
  const [selectedMonthId, setSelectedMonthId] = useState<string>(MONTH_PULSES[2].id);
  const [statusFilter, setStatusFilter] = useState<BuildCategory>("All");
  const [sortOrder, setSortOrder] = useState<"chronological" | "latest">("chronological");
  const [explorationFilter, setExplorationFilter] = useState<ExplorationKindFilter>("All");
  const [orbitPaused, setOrbitPaused] = useState(false);
  const [orbitVisible, setOrbitVisible] = useState(true);
  const [statsActive, setStatsActive] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const activeMonth = useMemo(
    () => MONTH_PULSES.find((m) => m.id === selectedMonthId) ?? MONTH_PULSES[0],
    [selectedMonthId],
  );

  const filteredTimeline = useMemo(() => {
    const items =
      statusFilter === "All"
        ? [...TIMELINE_ENTRIES]
        : TIMELINE_ENTRIES.filter((entry) => entry.status === statusFilter);
    items.sort((a, b) =>
      sortOrder === "chronological" ? a.sortOrder - b.sortOrder : b.sortOrder - a.sortOrder,
    );
    return items;
  }, [sortOrder, statusFilter]);

  const filteredExplorations = useMemo(() => {
    if (explorationFilter === "All") return EXPLORATION_ITEMS;
    return EXPLORATION_ITEMS.filter((item) => item.kind === explorationFilter);
  }, [explorationFilter]);

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => setReducedMotion(motionQuery.matches);
    syncMotion();
    motionQuery.addEventListener("change", syncMotion);
    return () => motionQuery.removeEventListener("change", syncMotion);
  }, []);

  // Scroll progress across #build-log and the Chapter 02 timeline spine.
  useEffect(() => {
    let frameId: number | null = null;

    const updateProgress = () => {
      frameId = null;
      const root = sectionRef.current;
      if (root) {
        const rect = root.getBoundingClientRect();
        const scrollable = Math.max(1, root.offsetHeight - window.innerHeight * 0.65);
        const passed = Math.min(scrollable, Math.max(0, -rect.top + window.innerHeight * 0.25));
        root.style.setProperty("--wrapped-progress", (passed / scrollable).toFixed(4));
      }

      const shell = timelineShellRef.current;
      if (shell) {
        const rect = shell.getBoundingClientRect();
        const span = Math.max(1, shell.offsetHeight);
        const filled = Math.min(1, Math.max(0.06, (window.innerHeight * 0.68 - rect.top) / span));
        shell.style.setProperty("--timeline-fill", filled.toFixed(4));
      }
    };

    const onScroll = () => {
      if (frameId === null) {
        frameId = window.requestAnimationFrame(updateProgress);
      }
    };

    updateProgress();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frameId !== null) window.cancelAnimationFrame(frameId);
    };
  }, [filteredTimeline.length]);

  // Track active chapter, orbit offscreen pause, and Chapter 01 count-up trigger.
  useEffect(() => {
    if (!("IntersectionObserver" in window)) {
      setStatsActive(true);
      return;
    }

    const chapterObserver = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveChapter(visible[0].target.id);
        }
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0.1, 0.4, 0.7] },
    );

    WRAPPED_CHAPTERS.forEach((chapter) => {
      const el = document.getElementById(chapter.id);
      if (el) chapterObserver.observe(el);
    });

    const orbitObserver = new IntersectionObserver(
      ([entry]) => setOrbitVisible(Boolean(entry?.isIntersecting)),
      { threshold: 0.05 },
    );
    if (openingRef.current) orbitObserver.observe(openingRef.current);

    const statsObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setStatsActive(true);
          statsObserver.disconnect();
        }
      },
      { threshold: 0.2 },
    );
    if (reviewRef.current) statsObserver.observe(reviewRef.current);

    return () => {
      chapterObserver.disconnect();
      orbitObserver.disconnect();
      statsObserver.disconnect();
    };
  }, []);

  // Progressive card reveal inside #build-log (keeps content visible if reduced motion or no IO).
  useEffect(() => {
    const root = sectionRef.current;
    if (!root || reducedMotion || !("IntersectionObserver" in window)) return;

    const nodes = Array.from(root.querySelectorAll<HTMLElement>("[data-wrapped-reveal]"));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.setAttribute("data-wrapped-reveal", "visible");
          observer.unobserve(entry.target);
        });
      },
      { threshold: 0.08 },
    );

    nodes.forEach((node) => {
      const rect = node.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.95) {
        node.setAttribute("data-wrapped-reveal", "visible");
      } else {
        node.setAttribute("data-wrapped-reveal", "waiting");
        observer.observe(node);
      }
    });

    return () => {
      observer.disconnect();
      nodes.forEach((node) => node.setAttribute("data-wrapped-reveal", "visible"));
    };
  }, [filteredTimeline.length, filteredExplorations.length, reducedMotion]);

  const effectiveOrbitPaused = orbitPaused || !orbitVisible || reducedMotion;

  return (
    <section
      id="build-log"
      ref={sectionRef}
      className={styles.wrapped}
      aria-labelledby="build-log-title"
    >
      {/* Sticky Chapter & Scroll Progress Bar */}
      <div className={styles.chapterBar}>
        <div className={styles.chapterInner}>
          <span className={styles.wrappedMark}>
            <span className={styles.wrappedYear}>2026</span>
            <span>Wrapped · Build Log</span>
          </span>
          <nav className={styles.chapterNav} aria-label="2026 Wrapped chapters">
            {WRAPPED_CHAPTERS.map((chapter) => (
              <a
                key={chapter.id}
                href={`#${chapter.id}`}
                className={styles.chapterLink}
                data-active={activeChapter === chapter.id}
              >
                {chapter.short}
              </a>
            ))}
          </nav>
        </div>
        <div className={styles.progressTrack} aria-hidden="true">
          <div className={styles.progressFill} />
        </div>
      </div>

      {/* Opening: 2026: The Year of Building */}
      <div id="wrapped-opening" ref={openingRef} className={styles.opening}>
        <div className={styles.openingGrid}>
          <div className={styles.openingCopy}>
            <p className={styles.openingKicker}>Build Log · 2026 Wrapped</p>
            <h2 id="build-log-title" className={styles.openingTitle}>
              <span className={styles.openingYear}>2026:</span>
              The Year of Building.
            </h2>
            <p className={styles.openingStatement}>
              Not everything shipped. Everything taught me something.
            </p>
            <p className={styles.openingSub}>
              From marketplace audits and isolated databases to a solo AI hackathon build, an
              offline Linux voice assistant, and cloud fundamentals—here is the honest story of
              what changed across 2026.
            </p>
            <div className={styles.openingActions}>
              <a href="#wrapped-review" className={styles.openingCta}>
                Unwrap 2026
              </a>
              <a href="#wrapped-built" className={styles.openingGhost}>
                Jump to timeline
              </a>
            </div>
          </div>

          <div className={styles.orbitStage}>
            <div className={styles.orbitRing}>
              <div className={styles.orbitCore}>
                <strong>bukssamuel</strong>
                <span>2026 · build log</span>
              </div>
              <ul
                className={styles.orbitNodes}
                data-paused={effectiveOrbitPaused}
                aria-label="Technologies used across 2026"
              >
                {ORBIT_STACK.map((tool, index) => (
                  <li
                    key={tool}
                    className={styles.orbitNode}
                    style={
                      {
                        "--idx": index,
                        "--total": ORBIT_STACK.length,
                      } as CSSProperties
                    }
                  >
                    {tool}
                  </li>
                ))}
              </ul>
            </div>
            {!reducedMotion ? (
              <button
                type="button"
                className={styles.orbitToggle}
                onClick={() => setOrbitPaused((current) => !current)}
              >
                {orbitPaused ? "Resume orbit" : "Pause orbit"}
              </button>
            ) : null}
          </div>
        </div>
      </div>

      {/* Chapter 01: The Year in Review */}
      <div id="wrapped-review" ref={reviewRef} className={styles.chapter}>
        <header className={styles.chapterHeader}>
          <div>
            <span className={styles.chapterIndex}>Chapter 01</span>
            <h2>The Year in Review.</h2>
          </div>
          <p className={styles.chapterLead}>
            Every figure below maps directly to documented repositories, build-log milestones, and
            recorded test runs—no inflated metrics.
          </p>
        </header>

        <div className={styles.statGrid}>
          {VERIFIED_STATS.map((stat, idx) => (
            <div
              key={stat.id}
              className={styles.statCell}
              data-wrapped-reveal="visible"
              style={{ "--stagger": idx } as CSSProperties}
            >
              <span className={styles.statNumber}>
                <AnimatedCount
                  value={stat.value}
                  active={statsActive}
                  reducedMotion={reducedMotion}
                />
                {stat.suffix ?? ""}
              </span>
              <div>
                <p className={styles.statLabel}>{stat.label}</p>
                <p className={styles.statSource}>{stat.source}</p>
              </div>
            </div>
          ))}
        </div>

        <div className={styles.momentumBox}>
          <div className={styles.momentumTop}>
            <h3>2026 Monthly Pulse</h3>
            <p className={styles.momentumHint}>Select a period to inspect what shifted.</p>
          </div>
          <div className={styles.monthTabs} role="tablist" aria-label="2026 monthly pulse">
            {MONTH_PULSES.map((pulse) => (
              <button
                key={pulse.id}
                type="button"
                role="tab"
                aria-selected={pulse.id === activeMonth.id}
                data-selected={pulse.id === activeMonth.id}
                className={styles.monthTab}
                onClick={() => setSelectedMonthId(pulse.id)}
              >
                <strong>{pulse.month}</strong>
                <span>{pulse.entriesCount}</span>
              </button>
            ))}
          </div>
          <div className={styles.monthDetail} role="tabpanel">
            <div>
              <h4>
                {activeMonth.month}: {activeMonth.headline}
              </h4>
              <p>{activeMonth.summary}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Chapter 02: What I Built */}
      <div id="wrapped-built" className={styles.chapter}>
        <header className={styles.chapterHeader}>
          <div>
            <span className={styles.chapterIndex}>Chapter 02</span>
            <h2>What I Built.</h2>
          </div>
          <p className={styles.chapterLead}>
            A chronological record combining the original portfolio build notes with verified 2026
            shipping milestones, audits, and prototypes.
          </p>
        </header>

        <div className={styles.controlsBar}>
          <div className={styles.filterGroup} role="group" aria-label="Filter timeline by status">
            {FILTER_OPTIONS.map((option) => (
              <button
                key={option}
                type="button"
                className={styles.filterBtn}
                aria-pressed={statusFilter === option}
                onClick={() => setStatusFilter(option)}
              >
                {option === "All" ? `All (${TIMELINE_ENTRIES.length})` : option}
              </button>
            ))}
          </div>
          <button
            type="button"
            className={styles.sortBtn}
            onClick={() =>
              setSortOrder((prev) => (prev === "chronological" ? "latest" : "chronological"))
            }
          >
            Order: {sortOrder === "chronological" ? "May → Dec" : "Dec → May"}
          </button>
        </div>

        <div ref={timelineShellRef} className={styles.timelineShell}>
          <div className={styles.timelineRail} aria-hidden="true">
            <div className={styles.timelineRailFill} />
          </div>

          <ol className={styles.timelineList}>
            {filteredTimeline.map((entry, idx) => (
              <li
                key={entry.id}
                className={styles.timelineItem}
                data-status={entry.status}
                data-wrapped-reveal="visible"
                style={{ "--stagger": Math.min(idx, 5) } as CSSProperties}
              >
                <span className={styles.timelineDot} aria-hidden="true" />
                <article className={styles.entryCard}>
                  <div className={styles.entryMeta}>
                    <time className={styles.entryDate} dateTime={entry.date}>
                      {entry.displayDate}
                    </time>
                    <div className={styles.statusRow}>
                      {entry.preservedOriginal ? (
                        <span className={styles.preservedTag}>Original log</span>
                      ) : null}
                      <span className={styles.statusBadge} data-status={entry.status}>
                        {entry.status}
                      </span>
                    </div>
                  </div>

                  <h3 className={styles.entryTitle}>{entry.title}</h3>
                  <p className={styles.entrySummary}>{entry.summary}</p>
                  <p className={styles.entryContribution}>
                    <strong>Contribution:</strong> {entry.contribution}
                  </p>

                  {entry.lesson ? (
                    <p className={styles.entryLesson}>
                      <strong>Key takeaway:</strong> {entry.lesson}
                    </p>
                  ) : null}

                  {entry.image ? (
                    <figure className={styles.mediaPlate}>
                      <Image
                        src={entry.image.src}
                        alt={entry.image.alt}
                        width={entry.image.width}
                        height={entry.image.height}
                        sizes="(max-width: 720px) 90vw, 640px"
                      />
                      <figcaption>{entry.image.caption}</figcaption>
                    </figure>
                  ) : null}

                  {entry.diagram ? <ArchitectureDiagram kind={entry.diagram} /> : null}

                  <div className={styles.entryFooter}>
                    <ul className={styles.stackList} aria-label="Technologies">
                      {entry.stack.map((tech) => (
                        <li key={tech}>{tech}</li>
                      ))}
                    </ul>
                    {entry.links?.length ? (
                      <div className={styles.entryLinks}>
                        {entry.links.map((link) => (
                          <a
                            key={link.href}
                            href={link.href}
                            target="_blank"
                            rel="noreferrer"
                          >
                            {link.label}
                          </a>
                        ))}
                      </div>
                    ) : null}
                  </div>
                </article>
              </li>
            ))}
          </ol>
        </div>
      </div>

      {/* Chapter 03: What I Explored */}
      <div id="wrapped-explored" className={styles.exploredBand}>
        <div className={styles.exploredInner}>
          <header className={styles.chapterHeader}>
            <div>
              <span className={styles.chapterIndex}>Chapter 03</span>
              <h2>What I Explored.</h2>
            </div>
            <p className={styles.chapterLead}>
              Research, concepts, cloud study, and community events—kept deliberately distinct from
              finished products.
            </p>
          </header>

          <div className={styles.controlsBar}>
            <div className={styles.filterGroup} role="group" aria-label="Filter explorations">
              {EXPLORATION_FILTERS.map((kind) => (
                <button
                  key={kind}
                  type="button"
                  className={styles.filterBtn}
                  aria-pressed={explorationFilter === kind}
                  onClick={() => setExplorationFilter(kind)}
                >
                  {kind}
                </button>
              ))}
            </div>
          </div>

          <div className={styles.exploredGrid}>
            {filteredExplorations.map((item, idx) => (
              <article
                key={item.id}
                className={styles.exploredCard}
                data-wrapped-reveal="visible"
                style={{ "--stagger": Math.min(idx, 4) } as CSSProperties}
              >
                <div>
                  <div className={styles.exploredCardTop}>
                    <span className={styles.exploredKind}>
                      {item.kind} · {item.period}
                    </span>
                    <span className={styles.statusBadge} data-status={item.status}>
                      {item.status}
                    </span>
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.summary}</p>
                  {item.diagram ? <ArchitectureDiagram kind={item.diagram} /> : null}
                </div>

                <div className={styles.entryFooter}>
                  <ul className={styles.stackList} aria-label="Focus areas">
                    {item.focus.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>

      {/* Chapter 04: What I Learned */}
      <div id="wrapped-learned" className={styles.lessonsBand}>
        <div className={styles.lessonsInner}>
          <header className={styles.chapterHeader}>
            <div>
              <span className={styles.chapterIndex}>Chapter 04</span>
              <h2>What I Learned.</h2>
            </div>
            <p className={styles.chapterLead}>
              Four shifts in how I architect, scope, and ship software—drawn straight from this
              year’s failures, audits, and constraints.
            </p>
          </header>

          <ol className={styles.lessonsList}>
            {ENGINEERING_LESSONS.map((lesson, idx) => (
              <li
                key={lesson.id}
                className={styles.lessonRow}
                data-wrapped-reveal="visible"
                style={{ "--stagger": idx } as CSSProperties}
              >
                <span className={styles.lessonNum}>{lesson.number}</span>
                <div>
                  <h3 className={styles.lessonTitle}>{lesson.title}</h3>
                  <p className={styles.lessonContext}>{lesson.context}</p>
                </div>
                <p className={styles.lessonTakeaway}>{lesson.takeaway}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>

      {/* Final Chapter: Still Building */}
      <div id="wrapped-closing" className={styles.closingBand}>
        <div className={styles.closingInner}>
          <div>
            <p className={styles.closingSignature}>bukssamuel</p>
            <h2 className={styles.closingTitle}>Still building.</h2>
            <p className={styles.closingCopy}>
              2026 wasn’t about pretending everything was production-ready on day one. It was about
              learning the systems underneath, documenting honest progress, and carrying sharper
              habits into what comes next.
            </p>
            <div className={styles.closingLinks}>
              <a href="#work">Selected projects</a>
              <a href="#terminal-title">Try the terminal</a>
              <a href="#contact">Get in touch</a>
            </div>
          </div>

          <aside className={styles.nextPanel} aria-label="Active next threads">
            <h3>Active threads heading forward</h3>
            <ul>
              <li>The Middleman browse-only launch &amp; payout-hold verification</li>
              <li>SEO Africa Industry Insight Session application (12 Dec)</li>
              <li>Global Africa Tech 2027 speaker profile draft (Algiers)</li>
              <li>AWS Cloud Practitioner Essentials, Linux &amp; AI evaluation practice</li>
            </ul>
          </aside>
        </div>
      </div>
    </section>
  );
}
