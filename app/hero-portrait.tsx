"use client";

import Image from "next/image";
import { useState } from "react";
import styles from "./home-hero.module.css";

export default function HeroPortrait() {
  const [revealed, setRevealed] = useState(false);

  return (
    <div className={styles.portraitWrap}>
      <button
        type="button"
        className={styles.portraitBtn}
        data-cursor="secret"
        data-revealed={revealed}
        aria-pressed={revealed}
        aria-label={
          revealed
            ? "Switch back to main portrait of Samuel Oguntona"
            : "Reveal alternate portrait of Samuel Oguntona at Venture Built Club"
        }
        onClick={() => setRevealed((current) => !current)}
      >
        <figure className={styles.portrait}>
          <Image
            src="/images/samuel-oguntona.jpg"
            alt="Samuel Oguntona smiling in a collared shirt"
            width={1030}
            height={1536}
            sizes="(max-width:740px) 78vw, 440px"
            priority
            fetchPriority="high"
            className={styles.portraitPrimary}
          />
          <Image
            src="/images/venture-built-solo.jpg"
            alt="Samuel Oguntona standing in front of the Venture Built Club banner"
            width={771}
            height={1024}
            sizes="(max-width:740px) 78vw, 440px"
            loading="lazy"
            fetchPriority="low"
            className={styles.portraitAlternate}
          />
        </figure>
        <span className={styles.portraitClue} aria-hidden="true">
          <span className={styles.portraitClueDot} />
          <span>{revealed ? "Main portrait" : "Venture Built"}</span>
          <svg
            className={styles.portraitSwapIcon}
            viewBox="0 0 16 16"
            width="12"
            height="12"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M11.5 3.5H4.5L6.5 1.5" />
            <path d="M4.5 12.5H11.5L9.5 14.5" />
          </svg>
        </span>
      </button>
    </div>
  );
}
