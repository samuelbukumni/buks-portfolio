"use client";

import { useState } from "react";
import styles from "./work-strip.module.css";

const projects = [
  { name: "The Middleman", detail: "Digital marketplace · In development", tone: "progress" },
  { name: "CampusShift", detail: "Escrow gigs · 19/20 Builders Jam", tone: "shipped" },
  { name: "Unhook", detail: "AI subscription tracker · Shipped", tone: "shipped" },
  { name: "S.A.M.U.E.L.", detail: "Offline Linux assistant · Experiment", tone: "research" },
  { name: "SYNAPSE", detail: "Multi-model critique · Experiment", tone: "research" },
  { name: "Refyne", detail: "Cloudflare Pages app · Live", tone: "shipped" },
] as const;

export default function WorkStrip() {
  const [paused, setPaused] = useState(false);

  return (
    <div className={styles.strip} data-paused={paused}>
      <div className={styles.label}>
        <span className={styles.labelText}>
          On my workbench · <span className={styles.pauseHint}>{paused ? "Paused" : "Click strip to pause"}</span>
        </span>
        <a href="#build-log" className={styles.wrappedEntry}>
          2026 Wrapped · Build Log ↓
        </a>
      </div>
      <button
        type="button"
        className={styles.window}
        onClick={() => setPaused((current) => !current)}
        aria-label={paused ? "Resume workbench project strip" : "Pause workbench project strip"}
        aria-pressed={paused}
      >
        <span className={styles.track}>
          {[0, 1].map((copy) => (
            <span className={styles.group} key={copy} aria-hidden={copy === 1 ? true : undefined}>
              {projects.map((project) => (
                <span className={styles.tile} key={project.name}>
                  <span className={styles.dot} data-tone={project.tone} aria-hidden="true" />
                  <span className={styles.tileText}>
                    <strong>{project.name}</strong>
                    <small>{project.detail}</small>
                  </span>
                </span>
              ))}
            </span>
          ))}
        </span>
      </button>
    </div>
  );
}
