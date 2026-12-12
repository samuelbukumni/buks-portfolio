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
            : "Reveal alternate portrait of Samuel Oguntona"
        }
        onClick={() => setRevealed((current) => !current)}
      >
        <figure className={styles.portrait}>
          <Image
            src="/images/samuel-oguntona.jpg"
            alt="Samuel Oguntona smiling in a collared shirt"
            width={1030}
            height={1536}
            sizes="(max-width:740px) 85vw, 40vw"
            priority
            className={styles.portraitPrimary}
          />
          <Image
            src="/images/venture-built-solo.jpg"
            alt="Samuel Oguntona at Venture Built Club"
            width={900}
            height={1200}
            sizes="(max-width:740px) 85vw, 40vw"
            className={styles.portraitAlternate}
          />
        </figure>
      </button>
    </div>
  );
}
