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
          <span>On my workbench · </span>
          <span className={styles.pauseHint}>
            <span className={styles.stateIcon} aria-hidden="true">
              <svg
                className={styles.iconPause}
                viewBox="0 0 12 12"
                width="10"
                height="10"
                fill="currentColor"
              >
                <rect x="2" y="1.5" width="2.6" height="9" rx="0.8" />
                <rect x="7.4" y="1.5" width="2.6" height="9" rx="0.8" />
              </svg>
              <svg
                className={styles.iconPlay}
                viewBox="0 0 12 12"
                width="10"
                height="10"
                fill="currentColor"
              >
                <path d="M3 1.75L10.25 6L3 10.25V1.75Z" />
              </svg>
            </span>
            <span>{paused ? "Paused" : "Click strip to pause"}</span>
          </span>
        </span>
        <a href="#build-log" className={styles.wrappedEntry}>
          <span>2026 Wrapped · Build Log</span>
          <span className="link-arrow" data-dir="down" aria-hidden="true">
            ↓
          </span>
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
