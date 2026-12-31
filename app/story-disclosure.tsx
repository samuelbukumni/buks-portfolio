"use client";

import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import styles from "./home.module.css";

const technologies = [
  { name: "Next.js", icon: "nextjs.ico" },
  { name: "TypeScript", icon: "typescript.png" },
  { name: "Supabase", icon: "supabase.ico" },
  { name: "Python", icon: "python.ico" },
  { name: "Git", icon: "git.ico" },
  { name: "Linux Mint", icon: "linux-mint.ico" },
];

const aiTools = [
  { name: "Claude", icon: "claude.svg" },
  { name: "Gemini", icon: "gemini.png" },
  { name: "Grok", icon: "grok.svg" },
  { name: "ChatGPT", icon: "chatgpt.svg" },
];

const LEAD_TEXT =
  "I’m Samuel Oguntona (Buks Samuel) — a Year 3 Information Systems student at Obafemi Awolowo University in Ile-Ife, Nigeria.";

function ToolList({ items, label }: { items: typeof technologies; label: string }) {
  return (
    <ul className={styles.tools} aria-label={label}>
      {items.map((tool) => (
        <li key={tool.name}>
          <span className={styles.toolIcon}>
            <Image src={`/icons/${tool.icon}`} alt="" width={20} height={20} unoptimized />
          </span>
          <span>{tool.name}</span>
        </li>
      ))}
    </ul>
  );
}

export default function StoryDisclosure() {
  const [open, setOpen] = useState(false);
  const leadRef = useRef<HTMLParagraphElement>(null);
  const wordRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const words = useMemo(() => LEAD_TEXT.split(" "), []);

  useEffect(() => {
    const motionOk = window.matchMedia("(prefers-reduced-motion: no-preference)");
    const resetWords = () => {
      wordRefs.current.forEach((span) => {
        if (span) span.style.opacity = "";
      });
    };

    if (!motionOk.matches) {
      resetWords();
      return;
    }

    let frame = 0;
    const update = () => {
      frame = 0;
      if (!motionOk.matches) {
        resetWords();
        return;
      }
      const el = leadRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // Complete reveal well before the paragraph reaches mid-screen so copy stays fully legible.
      const progress = Math.max(0, Math.min(1, (vh * 0.98 - rect.top) / (vh * 0.34)));
      const total = words.length;
      wordRefs.current.forEach((span, idx) => {
        if (!span) return;
        const start = (idx / total) * 0.72;
        const end = Math.min(1, start + 0.28);
        const local = Math.max(0, Math.min(1, (progress - start) / Math.max(0.01, end - start)));
        span.style.opacity = (0.64 + local * 0.36).toFixed(3);
      });
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    motionOk.addEventListener("change", update);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      motionOk.removeEventListener("change", update);
      if (frame) window.cancelAnimationFrame(frame);
      resetWords();
    };
  }, [words.length]);

  return (
    <div className={styles.storyCopy}>
      <p ref={leadRef} className={styles.storyLead}>
        {words.map((word, idx) => (
          <span
            key={`${word}-${idx}`}
            ref={(node) => {
              wordRefs.current[idx] = node;
            }}
            className={styles.scrubWord}
          >
            {word}
            {idx < words.length - 1 ? " " : ""}
          </span>
        ))}
      </p>
      <p>
        Shipping web apps and hackathon builds pulled me straight into databases, auth boundaries,
        deployment, and Linux debugging. That curiosity is what pulls me toward cloud
        infrastructure, security, and AI systems.
      </p>

      <button
        type="button"
        className={styles.storyToggle}
        aria-expanded={open}
        aria-controls="story-details-drawer"
        onClick={() => setOpen((current) => !current)}
      >
        <span>{open ? "Fold away the details" : "Uncover the deeper story & stack"}</span>
        <span className={styles.toggleGlyph} data-open={open} aria-hidden="true">
          <svg
            viewBox="0 0 12 12"
            width="11"
            height="11"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          >
            <line x1="2" y1="6" x2="10" y2="6" />
            <line className={styles.toggleGlyphVertical} x1="6" y1="2" x2="6" y2="10" />
          </svg>
        </span>
      </button>

      <div
        id="story-details-drawer"
        className={styles.storyDrawerWrap}
        data-open={open}
        aria-hidden={!open}
        inert={!open}
      >
        <div className={styles.storyDrawerInner}>
          <div className={styles.storyDrawer}>
            <p>
              Working on offline assistants and multi-model discussions made me curious about
              reliability, disagreement, permission boundaries, and where humans should stay in the
              loop. Outside code, I enjoy music, space and science, and trying unfamiliar things.
            </p>
            <div className={styles.toolGroup}>
              <h3>Technologies I work with</h3>
              <ToolList items={technologies} label="Technologies I work with" />
            </div>
            <div className={styles.toolGroup}>
              <h3>AI tools in my workflow</h3>
              <ToolList items={aiTools} label="AI tools I use" />
              <p className={styles.aiNote}>
                For ideas, explanations, and a second pass on code. The decisions and responsibility
                stay with me.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
