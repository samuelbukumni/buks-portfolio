"use client";
import { useState } from "react";
import styles from "./work-strip.module.css";
const projects = [
  { mark: "M", name: "The Middleman", detail: "Digital marketplace · In development", tone: "market" },
  { mark: "CS", name: "CampusShift", detail: "Escrow gigs · 19/20 Hackathon", tone: "skill" },
  { mark: "U", name: "Unhook", detail: "AI subscription tracker · Shipped", tone: "skill" },
  { mark: "S_", name: "S.A.M.U.E.L.", detail: "Offline Linux assistant · Experiment", tone: "assistant" },
  { mark: "◌", name: "SYNAPSE", detail: "Model discussions · Experiment", tone: "models" },
  { mark: "sp", name: "SkillPrint", detail: "Adaptive learning · Concept", tone: "skill" },
];
export default function WorkStrip() {
  const [paused, setPaused] = useState(false);
  return <div className={styles.strip} data-paused={paused}>
    <div className={styles.label}>
      <span>On my workbench</span>
      <a href="#build-log" className={styles.wrappedEntry}>2026 Wrapped · Build Log</a>
    </div>
    <button type="button" className={styles.window} onClick={() => setPaused(current => !current)} aria-label="Pause project cards" aria-pressed={paused}><span className={styles.track}>
      {[0, 1].map(copy => <span className={styles.group} key={copy} aria-hidden={copy === 1 ? true : undefined}>{projects.map(project => <span className={styles.tile} key={project.name}><span><strong>{project.name}</strong><small>{project.detail}</small></span></span>)}</span>)}
    </span></button>
  </div>;
}
