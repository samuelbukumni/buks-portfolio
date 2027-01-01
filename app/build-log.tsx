"use client";

import Image from "next/image";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
} from "react";
import {
  ENGINEERING_LESSONS,
  EXPLORATION_ITEMS,
  MONTH_PULSES,
  TIMELINE_ENTRIES,
  VERIFIED_STATS,
  WRAPPED_CHAPTERS,
  type BuildCategory,
  type ExplorationItem,
  type TimelineEntry,
} from "./build-log-data";
import { BuildLogDial } from "./build-log-dial";
import { ArchitectureDiagram } from "./build-log-diagrams";
import {
  SignaturePhotoGallery,
  SignaturePhotoLightbox,
  type FramedPhoto,
} from "./build-log-photo";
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

function CardVisualStage({
  entry,
  index,
  onOpenPhoto,
  reducedMotion,
}: {
  entry: TimelineEntry;
  index: number;
  onOpenPhoto: (photo: FramedPhoto) => void;
  reducedMotion: boolean;
}) {
  if (entry.photos?.length) {
    return (
      <div className={styles.stagePhotos}>
        <SignaturePhotoGallery
          photos={entry.photos}
          onOpenPhoto={onOpenPhoto}
          reducedMotion={reducedMotion}
        />
      </div>
    );
  }

  if (entry.diagram) {
    return (
      <div className={styles.stageDiagram}>
        <ArchitectureDiagram kind={entry.diagram} />
      </div>
    );
  }

  const numberLabel = String(index + 1).padStart(2, "0");
  return (
    <div className={styles.stageCover} data-status={entry.status} aria-hidden="true">
      <div className={styles.stageCoverTop}>
        <span className={styles.stageCoverDate}>{entry.displayDate}</span>
        <span className={styles.stageCoverIndex}>#{numberLabel}</span>
      </div>
      <div className={styles.stageCoverMain}>
        <span className={styles.stageCoverWatermark}>{numberLabel}</span>
        <p className={styles.stageCoverHeadline}>{entry.title}</p>
      </div>
      <div className={styles.stageCoverFoot}>
        <span>{entry.stack.slice(0, 3).join(" · ")}</span>
      </div>
    </div>
  );
}

export default function BuildLog() {
  const sectionRef = useRef<HTMLElement>(null);
  const openingRef = useRef<HTMLDivElement>(null);
  const reviewRef = useRef<HTMLDivElement>(null);
  const deckRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Array<HTMLElement | null>>([]);
  const timelineShellRef = useRef<HTMLDivElement>(null);
  const dockNavRef = useRef<HTMLElement>(null);

  const [activeChapter, setActiveChapter] = useState<string>(WRAPPED_CHAPTERS[0].id);
  const [dockVisible, setDockVisible] = useState(false);
  const [selectedMonthId, setSelectedMonthId] = useState<string>(MONTH_PULSES[2].id);
  const [statusFilter, setStatusFilter] = useState<BuildCategory>("All");
  const [sortOrder, setSortOrder] = useState<"chronological" | "latest">("chronological");
  const [viewMode, setViewMode] = useState<"deck" | "list">("deck");
  const [activeCardIndex, setActiveCardIndex] = useState(0);
  const [expandedCards, setExpandedCards] = useState<Record<string, boolean>>({});
  const [explorationFilter, setExplorationFilter] = useState<ExplorationKindFilter>("All");
  const [dialVisible, setDialVisible] = useState(true);
  const [statsActive, setStatsActive] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [activePhoto, setActivePhoto] = useState<FramedPhoto | null>(null);
  const [activeCertificate, setActiveCertificate] = useState<ExplorationItem | null>(null);
  const certCloseRef = useRef<HTMLButtonElement>(null);
  const certFrameRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!activeCertificate) return;
    const previousFocus =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    certCloseRef.current?.focus();

    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveCertificate(null);
        return;
      }
      if (event.key === "Tab" && certFrameRef.current) {
        const focusable = Array.from(
          certFrameRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
          ),
        );
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      previousFocus?.focus();
    };
  }, [activeCertificate]);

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

  const activeChapterIdx = useMemo(
    () => Math.max(0, WRAPPED_CHAPTERS.findIndex((c) => c.id === activeChapter)),
    [activeChapter],
  );

  const scrollToChapter = useCallback(
    (chapterId: string) => {
      const target = document.getElementById(chapterId);
      if (!target) return;
      target.scrollIntoView({
        behavior: reducedMotion ? "auto" : "smooth",
        block: "start",
      });
    },
    [reducedMotion],
  );

  const scrollToCard = useCallback(
    (index: number) => {
      const bounded = Math.max(0, Math.min(filteredTimeline.length - 1, index));
      setActiveCardIndex(bounded);
      const card = cardRefs.current[bounded];
      if (!card || !deckRef.current) return;
      const deck = deckRef.current;
      const left =
        card.offsetLeft - Math.max(0, (deck.clientWidth - card.clientWidth) / 2);
      deck.scrollTo({
        left: Math.max(0, left),
        behavior: reducedMotion ? "auto" : "smooth",
      });
    },
    [filteredTimeline.length, reducedMotion],
  );

  const handleDeckScroll = useCallback(() => {
    const deck = deckRef.current;
    if (!deck) return;
    const center = deck.scrollLeft + deck.clientWidth / 2;
    let closestIndex = 0;
    let closestDistance = Number.POSITIVE_INFINITY;
    cardRefs.current.forEach((card, idx) => {
      if (!card || idx >= filteredTimeline.length) return;
      const cardCenter = card.offsetLeft + card.clientWidth / 2;
      const distance = Math.abs(cardCenter - center);
      if (distance < closestDistance) {
        closestDistance = distance;
        closestIndex = idx;
      }
    });
    setActiveCardIndex(closestIndex);
  }, [filteredTimeline.length]);

  const handleDeckKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      scrollToCard(activeCardIndex + 1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      scrollToCard(activeCardIndex - 1);
    }
  };

  const toggleExpandCard = (id: string) => {
    setExpandedCards((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  useEffect(() => {
    setActiveCardIndex(0);
    if (deckRef.current) {
      deckRef.current.scrollTo({ left: 0, behavior: "auto" });
    }
  }, [statusFilter, sortOrder]);

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => setReducedMotion(motionQuery.matches);
    syncMotion();
    motionQuery.addEventListener("change", syncMotion);
    return () => motionQuery.removeEventListener("change", syncMotion);
  }, []);

  // Scroll progress across #build-log, dock visibility, and list-view timeline spine.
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

        const inWrapped =
          rect.top < window.innerHeight * 0.55 && rect.bottom > window.innerHeight * 0.68;
        setDockVisible(inWrapped);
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
  }, [filteredTimeline.length, viewMode]);

  useEffect(() => {
    const nav = dockNavRef.current;
    if (!nav) return;
    const activeBtn = nav.querySelector<HTMLButtonElement>('[data-active="true"]');
    if (!activeBtn) return;
    const targetLeft = activeBtn.offsetLeft - (nav.clientWidth - activeBtn.clientWidth) / 2;
    nav.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: reducedMotion ? "auto" : "smooth",
    });
  }, [activeChapter, reducedMotion]);

  // Track active chapter, dial offscreen pause, and Chapter 01 count-up trigger.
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
      { rootMargin: "-22% 0px -52% 0px", threshold: [0.1, 0.35, 0.65] },
    );

    WRAPPED_CHAPTERS.forEach((chapter) => {
      const el = document.getElementById(chapter.id);
      if (el) chapterObserver.observe(el);
    });

    const dialObserver = new IntersectionObserver(
      ([entry]) => setDialVisible(Boolean(entry?.isIntersecting)),
      { threshold: 0.05 },
    );
    if (openingRef.current) dialObserver.observe(openingRef.current);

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
      dialObserver.disconnect();
      statsObserver.disconnect();
    };
  }, []);

  // Progressive reveal for below-the-fold elements inside #build-log.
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
  }, [filteredTimeline.length, filteredExplorations.length, reducedMotion, viewMode]);

  return (
    <section
      id="build-log"
      ref={sectionRef}
      className={styles.wrapped}
      aria-labelledby="build-log-title"
    >
      {/* Razor-thin sticky progress hairline */}
      <div className={styles.topProgressBar} aria-hidden="true">
        <div className={styles.progressFill} />
      </div>

      {/* Opening: 2026: The Year of Building */}
      <div id="wrapped-opening" ref={openingRef} className={styles.opening}>
        <div className={styles.openingGrid}>
          <div className={styles.openingCopy}>
            <p className={styles.openingKicker}>Build Log · 2026 Wrapped</p>
            <h2 id="build-log-title" className={styles.openingTitle}>
              <span className={styles.openingYear}>2026:</span>{" "}
              The Year of Building.
            </h2>
            <p className={styles.openingStatement}>
              Not everything shipped. Everything taught me something.
            </p>
            <p className={styles.openingSub}>
              An honest record of 2026—audits, prototypes, hackathons, and cloud practice.
            </p>
            <div className={styles.openingActions}>
              <button
                type="button"
                className={styles.openingCta}
                onClick={() => scrollToChapter("wrapped-review")}
              >
                Unwrap 2026
              </button>
              <button
                type="button"
                className={styles.openingGhost}
                onClick={() => scrollToChapter("wrapped-built")}
              >
                Explore the 2026 deck
              </button>
            </div>
          </div>

          <BuildLogDial visible={dialVisible} reducedMotion={reducedMotion} />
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
            {MONTH_PULSES.map((pulse, idx) => (
              <button
                key={pulse.id}
                id={`month-tab-${pulse.id}`}
                type="button"
                role="tab"
                tabIndex={pulse.id === activeMonth.id ? 0 : -1}
                aria-selected={pulse.id === activeMonth.id}
                aria-controls={`month-panel-${pulse.id}`}
                data-selected={pulse.id === activeMonth.id}
                className={styles.monthTab}
                onClick={() => setSelectedMonthId(pulse.id)}
                onKeyDown={(event) => {
                  if (
                    event.key === "ArrowRight" ||
                    event.key === "ArrowLeft" ||
                    event.key === "Home" ||
                    event.key === "End"
                  ) {
                    event.preventDefault();
                    const nextIdx =
                      event.key === "Home"
                        ? 0
                        : event.key === "End"
                          ? MONTH_PULSES.length - 1
                          : (idx + (event.key === "ArrowRight" ? 1 : -1) + MONTH_PULSES.length) %
                            MONTH_PULSES.length;
                    const nextPulse = MONTH_PULSES[nextIdx];
                    setSelectedMonthId(nextPulse.id);
                    document.getElementById(`month-tab-${nextPulse.id}`)?.focus();
                  }
                }}
              >
                <strong>{pulse.month}</strong>
                <span>{pulse.entriesCount}</span>
              </button>
            ))}
          </div>
          <div
            id={`month-panel-${activeMonth.id}`}
            className={styles.monthDetail}
            role="tabpanel"
            aria-labelledby={`month-tab-${activeMonth.id}`}
          >
            <div key={activeMonth.id} className={styles.monthDetailInner}>
              <h4>
                {activeMonth.month}: {activeMonth.headline}
              </h4>
              <p>{activeMonth.summary}</p>
            </div>
          </div>
        </div>

        <div className={styles.chapterNextRow}>
          <button
            type="button"
            className={styles.nextChapterBtn}
            onClick={() => scrollToChapter("wrapped-built")}
          >
            <span>Next: Chapter 02 · What I Built</span>
            <span className="link-arrow" data-dir="down" aria-hidden="true">
              ↓
            </span>
          </button>
        </div>
      </div>

      {/* Chapter 02: What I Built — Tactile Horizontal Deck + Optional Full List */}
      <div id="wrapped-built" className={styles.chapter}>
        <header className={styles.chapterHeader}>
          <div>
            <span className={styles.chapterIndex}>Chapter 02</span>
            <h2>What I Built.</h2>
          </div>
          <p className={styles.chapterLead}>
            Glide through the 2026 build deck card by card, or switch to the full vertical
            timeline. All four original portfolio build-log notes are preserved inside.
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

          <div className={styles.utilityControls}>
            <div className={styles.viewToggle} role="group" aria-label="Timeline layout mode">
              <button
                type="button"
                className={styles.viewToggleBtn}
                aria-pressed={viewMode === "deck"}
                onClick={() => setViewMode("deck")}
              >
                Story deck
              </button>
              <button
                type="button"
                className={styles.viewToggleBtn}
                aria-pressed={viewMode === "list"}
                onClick={() => setViewMode("list")}
              >
                Full list
              </button>
            </div>

            <button
              type="button"
              className={styles.sortBtn}
              data-order={sortOrder}
              onClick={() =>
                setSortOrder((prev) => (prev === "chronological" ? "latest" : "chronological"))
              }
            >
              <svg
                className={styles.sortIcon}
                viewBox="0 0 14 14"
                width="12"
                height="12"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M2.5 5H11.5L9 2.5" />
                <path d="M11.5 9H2.5L5 11.5" />
              </svg>
              <span>{sortOrder === "chronological" ? "May → Dec" : "Dec → May"}</span>
            </button>
          </div>
        </div>

        {viewMode === "deck" ? (
          <div className={styles.deckRegion}>
            <div className={styles.deckToolbar}>
              <span className={styles.deckCounter}>
                <strong>{String(activeCardIndex + 1).padStart(2, "0")}</strong> /{" "}
                {String(filteredTimeline.length).padStart(2, "0")} ·{" "}
                {filteredTimeline[activeCardIndex]?.displayDate}
              </span>
              <div className={styles.deckArrows}>
                <button
                  type="button"
                  className={styles.deckArrowBtn}
                  onClick={() => scrollToCard(activeCardIndex - 1)}
                  disabled={activeCardIndex === 0}
                  aria-label="Previous milestone card"
                >
                  <span className="link-arrow" data-dir="left" aria-hidden="true">
                    ←
                  </span>
                  <span>Prev</span>
                </button>
                <button
                  type="button"
                  className={styles.deckArrowBtn}
                  onClick={() => scrollToCard(activeCardIndex + 1)}
                  disabled={activeCardIndex >= filteredTimeline.length - 1}
                  aria-label="Next milestone card"
                >
                  <span>Next</span>
                  <span className="link-arrow" data-dir="right" aria-hidden="true">
                    →
                  </span>
                </button>
              </div>
            </div>

            <div
              ref={deckRef}
              className={styles.deckTrack}
              tabIndex={0}
              role="region"
              aria-label="2026 project story deck. Use left and right arrow keys to browse."
              onScroll={handleDeckScroll}
              onKeyDown={handleDeckKeyDown}
            >
              {filteredTimeline.map((entry, idx) => {
                const isActive = idx === activeCardIndex;
                const isExpanded = Boolean(expandedCards[entry.id]);
                return (
                  <article
                    key={entry.id}
                    ref={(el) => {
                      cardRefs.current[idx] = el;
                    }}
                    className={styles.storyCard}
                    data-active={isActive}
                    onClick={() => {
                      if (!isActive) scrollToCard(idx);
                    }}
                    onFocus={() => {
                      if (!isActive) scrollToCard(idx);
                    }}
                  >
                    <CardVisualStage
                      entry={entry}
                      index={idx}
                      onOpenPhoto={setActivePhoto}
                      reducedMotion={reducedMotion}
                    />

                    <div className={styles.storyBody}>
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
                      {entry.highlightBadge ? (
                        <p className={styles.highlightBadge}>{entry.highlightBadge}</p>
                      ) : null}
                      <p className={styles.entrySummary}>{entry.summary}</p>
                      {entry.evidenceTable?.length ? (
                        <div className={styles.evidenceTableWrap}>
                          <table className={styles.evidenceTable}>
                            <caption className="sr-only">
                              {entry.title} forensic evidence
                            </caption>
                            <thead>
                              <tr>
                                <th scope="col">Layer</th>
                                <th scope="col">Command / Artifact</th>
                                <th scope="col">Verdict</th>
                              </tr>
                            </thead>
                            <tbody>
                              {entry.evidenceTable.map((row) => (
                                <tr key={row.layer}>
                                  <td>{row.layer}</td>
                                  <td><code>{row.artifact}</code></td>
                                  <td>{row.verdict}</td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>
                      ) : null}

                      <button
                        type="button"
                        className={styles.notesToggle}
                        aria-expanded={isExpanded}
                        aria-controls={`notes-drawer-${entry.id}`}
                        onClick={(event) => {
                          event.stopPropagation();
                          toggleExpandCard(entry.id);
                        }}
                      >
                        <span>{isExpanded ? "Hide build notes" : "Read contribution & takeaway"}</span>
                        <span className={styles.notesGlyph} data-open={isExpanded} aria-hidden="true">
                          <svg
                            viewBox="0 0 12 12"
                            width="10"
                            height="10"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.6"
                            strokeLinecap="round"
                          >
                            <line x1="2" y1="6" x2="10" y2="6" />
                            <line className={styles.notesGlyphVertical} x1="6" y1="2" x2="6" y2="10" />
                          </svg>
                        </span>
                      </button>

                      <div
                        id={`notes-drawer-${entry.id}`}
                        className={styles.notesDrawerWrap}
                        data-open={isExpanded}
                        aria-hidden={!isExpanded}
                        inert={!isExpanded}
                      >
                        <div className={styles.notesDrawerInner}>
                          <div className={styles.notesDrawer}>
                            <p className={styles.entryContribution}>
                              <strong>Contribution:</strong> {entry.contribution}
                            </p>
                            {entry.lesson ? (
                              <p className={styles.entryLesson}>
                                <strong>Key takeaway:</strong> {entry.lesson}
                              </p>
                            ) : null}
                          </div>
                        </div>
                      </div>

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
                                onClick={(event) => event.stopPropagation()}
                              >
                                {link.label}
                              </a>
                            ))}
                          </div>
                        ) : null}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Interactive Date Scrubber Strip */}
            <div className={styles.scrubber} role="group" aria-label="Jump to milestone">
              {filteredTimeline.map((entry, idx) => (
                <button
                  key={entry.id}
                  type="button"
                  aria-current={idx === activeCardIndex ? "step" : undefined}
                  data-active={idx === activeCardIndex}
                  className={styles.scrubberTick}
                  onClick={() => scrollToCard(idx)}
                >
                  <span className={styles.scrubberDot} data-status={entry.status} aria-hidden="true" />
                  <span className={styles.scrubberDate}>{entry.displayDate}</span>
                </button>
              ))}
            </div>
          </div>
        ) : (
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
                  style={{ "--stagger": Math.min(idx, 3) } as CSSProperties}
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
                    {entry.highlightBadge ? (
                      <p className={styles.highlightBadge}>{entry.highlightBadge}</p>
                    ) : null}
                    <p className={styles.entrySummary}>{entry.summary}</p>
                    {entry.evidenceTable?.length ? (
                      <div className={styles.evidenceTableWrap}>
                        <table className={styles.evidenceTable}>
                          <caption className="sr-only">
                            {entry.title} forensic evidence
                          </caption>
                          <thead>
                            <tr>
                              <th scope="col">Layer</th>
                              <th scope="col">Command / Artifact</th>
                              <th scope="col">Verdict</th>
                            </tr>
                          </thead>
                          <tbody>
                            {entry.evidenceTable.map((row) => (
                              <tr key={row.layer}>
                                <td>{row.layer}</td>
                                <td><code>{row.artifact}</code></td>
                                <td>{row.verdict}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    ) : null}
                    <p className={styles.entryContribution}>
                      <strong>Contribution:</strong> {entry.contribution}
                    </p>

                    {entry.lesson ? (
                      <p className={styles.entryLesson}>
                        <strong>Key takeaway:</strong> {entry.lesson}
                      </p>
                    ) : null}

                    {entry.photos?.length ? (
                      <div className={styles.listPhotos}>
                        <SignaturePhotoGallery
                          photos={entry.photos}
                          onOpenPhoto={setActivePhoto}
                          reducedMotion={reducedMotion}
                        />
                      </div>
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
        )}

        <div className={styles.chapterNextRow}>
          <button
            type="button"
            className={styles.nextChapterBtn}
            onClick={() => scrollToChapter("wrapped-explored")}
          >
            <span>Next: Chapter 03 · What I Explored</span>
            <span className="link-arrow" data-dir="down" aria-hidden="true">
              ↓
            </span>
          </button>
        </div>
      </div>

      {/* Chapter 03: What I Explored (Asymmetric Bento Grid) */}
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
                data-ember={item.emberTheme ? "true" : undefined}
                data-wrapped-reveal="visible"
                style={{ "--stagger": Math.min(idx, 3) } as CSSProperties}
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
                  {item.location ? (
                    <p className={styles.exploredLocation}>{item.location}</p>
                  ) : null}
                  <p>{item.summary}</p>
                  {item.certificatePreview && item.certificatePdf ? (
                    <div className={styles.certMediaBlock}>
                      <button
                        type="button"
                        className={styles.certPreviewBtn}
                        onClick={() => setActiveCertificate(item)}
                        aria-label={`View full certificate: ${item.title}`}
                      >
                        <Image
                          src={item.certificatePreview}
                          alt="Builders Jam Hackathon 2026 Certificate of Participation for Samuel Oguntona"
                          width={1600}
                          height={1236}
                          sizes="(max-width: 820px) 90vw, 560px"
                          unoptimized
                        />
                      </button>
                      <div className={styles.certActions}>
                        <button
                          type="button"
                          className={styles.certPrimaryBtn}
                          onClick={() => setActiveCertificate(item)}
                        >
                          View Certificate
                        </button>
                        <a
                          href={item.certificatePdf}
                          target="_blank"
                          rel="noreferrer"
                          className={styles.certSecondaryLink}
                        >
                          <span>Open PDF</span>
                          <span className="link-arrow" data-dir="ne" aria-hidden="true">
                            ↗
                          </span>
                        </a>
                      </div>
                    </div>
                  ) : null}
                  {item.photos?.length ? (
                    <div className={styles.exploredPhotos}>
                      <SignaturePhotoGallery
                        photos={item.photos}
                        onOpenPhoto={setActivePhoto}
                        reducedMotion={reducedMotion}
                      />
                    </div>
                  ) : null}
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

          <div className={styles.chapterNextRow}>
            <button
              type="button"
              className={styles.nextChapterBtn}
              onClick={() => scrollToChapter("wrapped-learned")}
            >
              <span>Next: Chapter 04 · What I Learned</span>
              <span className="link-arrow" data-dir="down" aria-hidden="true">
                ↓
              </span>
            </button>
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
                style={{ "--stagger": Math.min(idx, 3) } as CSSProperties}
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
              <a href="#terminal">Try the terminal</a>
              <a href="#contact">Get in touch</a>
            </div>
          </div>

          <aside className={styles.nextPanel} aria-label="Active next threads">
            <h3>Active threads heading forward</h3>
            <ul>
              <li>The Middleman browse-only launch &amp; payout-hold verification</li>
              <li>Global Africa Tech 2027 speaker profile draft (Algiers)</li>
              <li>AWS Cloud Practitioner Essentials, Linux administration &amp; security fundamentals</li>
              <li>AI infrastructure, evaluation &amp; multi-model reliability practice</li>
            </ul>
          </aside>
        </div>
      </div>

      {/* Floating Bottom Chapter Dock (Effortless chapter gliding while inside 2026 Wrapped) */}
      <div
        className={styles.floatingDock}
        data-visible={dockVisible}
        aria-hidden={!dockVisible}
        inert={!dockVisible}
      >
        <div className={styles.dockPill}>
          <button
            type="button"
            className={styles.dockStep}
            aria-label="Previous chapter"
            disabled={activeChapterIdx === 0}
            tabIndex={dockVisible ? 0 : -1}
            onClick={() => scrollToChapter(WRAPPED_CHAPTERS[activeChapterIdx - 1].id)}
          >
            <span className="link-arrow" data-dir="up" aria-hidden="true">
              ↑
            </span>
          </button>

          <nav ref={dockNavRef} className={styles.dockNav} aria-label="2026 Wrapped chapters">
            {WRAPPED_CHAPTERS.map((chapter) => (
              <button
                key={chapter.id}
                type="button"
                className={styles.dockItem}
                data-active={activeChapter === chapter.id}
                aria-current={activeChapter === chapter.id ? "location" : undefined}
                tabIndex={dockVisible ? 0 : -1}
                onClick={() => scrollToChapter(chapter.id)}
              >
                {chapter.short}
              </button>
            ))}
          </nav>

          <button
            type="button"
            className={styles.dockStep}
            aria-label="Next chapter"
            disabled={activeChapterIdx >= WRAPPED_CHAPTERS.length - 1}
            tabIndex={dockVisible ? 0 : -1}
            onClick={() => scrollToChapter(WRAPPED_CHAPTERS[activeChapterIdx + 1].id)}
          >
            <span className="link-arrow" data-dir="down" aria-hidden="true">
              ↓
            </span>
          </button>
        </div>
      </div>
      <SignaturePhotoLightbox
        photo={activePhoto}
        onClose={() => setActivePhoto(null)}
      />
      {activeCertificate && activeCertificate.certificatePreview && activeCertificate.certificatePdf ? (
        <div
          className={styles.certModalBackdrop}
          role="dialog"
          aria-modal="true"
          aria-label={activeCertificate.title}
          onClick={() => setActiveCertificate(null)}
        >
          <div
            ref={certFrameRef}
            className={styles.certModalFrame}
            onClick={(event) => event.stopPropagation()}
          >
            <div className={styles.certModalTop}>
              <span className={styles.certModalStamp}>
                {activeCertificate.period} · GDG on Campus OAU
              </span>
              <button
                ref={certCloseRef}
                type="button"
                className={styles.certModalClose}
                onClick={() => setActiveCertificate(null)}
                aria-label="Close certificate preview"
              >
                Close ×
              </button>
            </div>
            <div className={styles.certModalImageWrap}>
              <Image
                src={activeCertificate.certificatePreview}
                alt="Builders Jam Hackathon 2026 Certificate of Participation for Samuel Oguntona"
                width={1600}
                height={1236}
                sizes="92vw"
                unoptimized
              />
            </div>
            <div className={styles.certModalFooter}>
              <div>
                <p className={styles.certModalTitle}>{activeCertificate.title}</p>
                {activeCertificate.signedBy ? (
                  <p className={styles.certModalSub}>Signed by {activeCertificate.signedBy}</p>
                ) : null}
                {activeCertificate.teamProject ? (
                  <p className={styles.certModalSub}>{activeCertificate.teamProject}</p>
                ) : null}
              </div>
              <a
                href={activeCertificate.certificatePdf}
                target="_blank"
                rel="noreferrer"
                className={styles.certPrimaryBtn}
              >
                <span>Open / Download PDF</span>
                <span className="link-arrow" data-dir="ne" aria-hidden="true">
                  ↗
                </span>
              </a>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
