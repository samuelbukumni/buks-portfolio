"use client";

import Image from "next/image";
import { useState, type CSSProperties } from "react";
import { ORBIT_TOOLS, type OrbitTool } from "./build-log-data";
import styles from "./build-log.module.css";

const OUTER_TOOLS = ORBIT_TOOLS.filter((tool) => tool.ring === "outer");
const INNER_TOOLS = ORBIT_TOOLS.filter((tool) => tool.ring === "inner");

const TICKS = Array.from({ length: 60 }, (_, index) => {
  const angle = (index * 6 * Math.PI) / 180;
  const isMajor = index % 5 === 0;
  const rOuter = 192;
  const rInner = isMajor ? 182 : 187;
  return {
    index,
    isMajor,
    x1: Number((200 + Math.cos(angle) * rInner).toFixed(2)),
    y1: Number((200 + Math.sin(angle) * rInner).toFixed(2)),
    x2: Number((200 + Math.cos(angle) * rOuter).toFixed(2)),
    y2: Number((200 + Math.sin(angle) * rOuter).toFixed(2)),
  };
});

export function BuildLogDial({
  visible,
  reducedMotion,
}: {
  visible: boolean;
  reducedMotion: boolean;
}) {
  const [userPaused, setUserPaused] = useState(false);
  const [hoveredTool, setHoveredTool] = useState<OrbitTool | null>(null);
  const [lockedTool, setLockedTool] = useState<OrbitTool | null>(null);

  const activeTool = hoveredTool ?? lockedTool;
  const isPaused = userPaused || !visible || reducedMotion || activeTool !== null;

  const handleSelect = (tool: OrbitTool) => {
    setLockedTool((current) => (current?.name === tool.name ? null : tool));
  };

  return (
    <div className={styles.dialWrap}>
      <div
        className={styles.dialStage}
        onMouseLeave={() => setHoveredTool(null)}
      >
        {/* Precision SVG Chronograph Bezel & Tracks */}
        <svg
          viewBox="0 0 400 400"
          className={styles.dialSvg}
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="dialGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#68ee86" stopOpacity="0.14" />
              <stop offset="55%" stopColor="#416c55" stopOpacity="0.06" />
              <stop offset="100%" stopColor="#1b1d1a" stopOpacity="0" />
            </radialGradient>
          </defs>

          <circle cx="200" cy="200" r="196" fill="url(#dialGlow)" />
          <circle cx="200" cy="200" r="192" className={styles.dialBezelRing} />
          <circle cx="200" cy="200" r="158" className={styles.dialTrackOuter} />
          <circle cx="200" cy="200" r="102" className={styles.dialTrackInner} />

          {TICKS.map((tick) => (
            <line
              key={tick.index}
              x1={tick.x1}
              y1={tick.y1}
              x2={tick.x2}
              y2={tick.y2}
              className={tick.isMajor ? styles.dialTickMajor : styles.dialTickMinor}
            />
          ))}
        </svg>

        {/* Outer Orbit Ring */}
        <ul
          className={`${styles.dialOrbit} ${styles.dialOrbitOuter}`}
          data-paused={isPaused}
          aria-label="Core engineering technologies"
        >
          {OUTER_TOOLS.map((tool, index) => {
            const selected = activeTool?.name === tool.name;
            return (
              <li
                key={tool.name}
                className={styles.dialSatelliteOuter}
                style={
                  {
                    "--idx": index,
                    "--total": OUTER_TOOLS.length,
                  } as CSSProperties
                }
              >
                <button
                  type="button"
                  className={styles.medallion}
                  data-active={selected}
                  aria-pressed={lockedTool?.name === tool.name}
                  aria-label={`${tool.name}: ${tool.role}`}
                  onMouseEnter={() => setHoveredTool(tool)}
                  onFocus={() => setHoveredTool(tool)}
                  onBlur={() => setHoveredTool(null)}
                  onClick={() => handleSelect(tool)}
                >
                  <span className={styles.medallionIcon}>
                    <Image src={tool.icon} alt="" width={20} height={20} unoptimized />
                  </span>
                </button>
              </li>
            );
          })}
        </ul>

        {/* Inner Counter-Orbit Ring */}
        <ul
          className={`${styles.dialOrbit} ${styles.dialOrbitInner}`}
          data-paused={isPaused}
          aria-label="Workflow and AI companions"
        >
          {INNER_TOOLS.map((tool, index) => {
            const selected = activeTool?.name === tool.name;
            return (
              <li
                key={tool.name}
                className={styles.dialSatelliteInner}
                style={
                  {
                    "--idx": index,
                    "--total": INNER_TOOLS.length,
                  } as CSSProperties
                }
              >
                <button
                  type="button"
                  className={`${styles.medallion} ${styles.medallionInner}`}
                  data-active={selected}
                  aria-pressed={lockedTool?.name === tool.name}
                  aria-label={`${tool.name}: ${tool.role}`}
                  onMouseEnter={() => setHoveredTool(tool)}
                  onFocus={() => setHoveredTool(tool)}
                  onBlur={() => setHoveredTool(null)}
                  onClick={() => handleSelect(tool)}
                >
                  <span className={styles.medallionIcon}>
                    <Image src={tool.icon} alt="" width={18} height={18} unoptimized />
                  </span>
                </button>
              </li>
            );
          })}
        </ul>

        {/* Center Instrument Readout */}
        <div className={styles.dialCore} aria-live="polite">
          {activeTool ? (
            <>
              <span className={styles.dialCoreTag}>{activeTool.role}</span>
              <strong className={styles.dialCoreTitle}>{activeTool.name}</strong>
              <p className={styles.dialCoreNote}>{activeTool.yearNote}</p>
            </>
          ) : (
            <>
              <span className={styles.dialCoreTag}>Stack dial</span>
              <strong className={styles.dialCoreYear}>2026</strong>
              <p className={styles.dialCoreNote}>Hover or tap a tool</p>
            </>
          )}
        </div>
      </div>

      <div className={styles.dialControls}>
        {!reducedMotion ? (
          <button
            type="button"
            className={styles.dialToggle}
            data-paused={userPaused}
            onClick={() => setUserPaused((current) => !current)}
          >
            <span className={styles.dialStateIcon} aria-hidden="true">
              <svg
                className={styles.dialIconPause}
                viewBox="0 0 12 12"
                width="10"
                height="10"
                fill="currentColor"
              >
                <rect x="2" y="1.5" width="2.6" height="9" rx="0.8" />
                <rect x="7.4" y="1.5" width="2.6" height="9" rx="0.8" />
              </svg>
              <svg
                className={styles.dialIconPlay}
                viewBox="0 0 12 12"
                width="10"
                height="10"
                fill="currentColor"
              >
                <path d="M3 1.75L10.25 6L3 10.25V1.75Z" />
              </svg>
            </span>
            <span>{userPaused ? "Resume dial" : "Pause dial"}</span>
          </button>
        ) : null}
        {lockedTool ? (
          <button
            type="button"
            className={styles.dialReset}
            onClick={() => setLockedTool(null)}
          >
            Reset view
          </button>
        ) : null}
      </div>
    </div>
  );
}
