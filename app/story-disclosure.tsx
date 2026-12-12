"use client";

import Image from "next/image";
import { useState } from "react";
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

  return (
    <div className={styles.storyCopy}>
      <p className={styles.storyLead}>
        I’m Samuel Oguntona (Buks Samuel) — studying Information Systems at Obafemi Awolowo
        University in Ile-Ife, Nigeria.
      </p>
      <p>
        Shipping products pulled me into databases, auth, payments, deployment, and Linux. That
        curiosity is what pulls me toward cloud engineering and AI evaluation.
      </p>

      <button
        type="button"
        className={styles.storyToggle}
        aria-expanded={open}
        onClick={() => setOpen((current) => !current)}
      >
        {open ? "Fold away the details" : "Uncover the deeper story & stack +"}
      </button>

      {open ? (
        <div className={styles.storyDrawer}>
          <p>
            Working on assistants and multi-model discussions made me curious about reliability,
            disagreement, and where humans should stay in the loop. Outside code, I enjoy music,
            space and science, and trying unfamiliar things.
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
      ) : null}
    </div>
  );
}
