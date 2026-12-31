"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import HeroPortrait from "./hero-portrait";
import WorkStrip from "./work-strip";
import styles from "./home-hero.module.css";

const FIRST_NAME = "Samuel".split("");
const LAST_NAME = "Oguntona.".split("");

export default function HomeHero() {
  const heroRef = useRef<HTMLElement>(null);
  const lineOneRef = useRef<HTMLSpanElement>(null);
  const lineTwoRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const motionOk = window.matchMedia("(prefers-reduced-motion: no-preference)");
    const wideViewport = window.matchMedia("(min-width: 721px)");

    const resetTransform = () => {
      if (lineOneRef.current) lineOneRef.current.style.transform = "";
      if (lineTwoRef.current) lineTwoRef.current.style.transform = "";
    };

    if (!motionOk.matches) {
      resetTransform();
      return;
    }

    let frame = 0;
    const update = () => {
      frame = 0;
      if (!motionOk.matches || !wideViewport.matches) {
        resetTransform();
        return;
      }
      const hero = heroRef.current;
      if (!hero) return;
      const rect = hero.getBoundingClientRect();
      const progress = Math.max(0, Math.min(1, -rect.top / Math.max(1, rect.height)));
      if (lineOneRef.current) {
        lineOneRef.current.style.transform = `translate3d(${(-progress * 16).toFixed(1)}px, 0, 0)`;
      }
      if (lineTwoRef.current) {
        lineTwoRef.current.style.transform = `translate3d(${(progress * 16).toFixed(1)}px, 0, 0)`;
      }
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    motionOk.addEventListener("change", update);
    wideViewport.addEventListener("change", update);
    return () => {
      window.removeEventListener("scroll", onScroll);
      motionOk.removeEventListener("change", update);
      wideViewport.removeEventListener("change", update);
      if (frame) window.cancelAnimationFrame(frame);
      resetTransform();
    };
  }, []);

  return (
    <>
      <section ref={heroRef} className={styles.hero} aria-labelledby="hero-title">
        <div className={styles.inner}>
          <div className={styles.copy}>
            <p className={styles.hello}>Hello, I’m</p>
            <h1 id="hero-title" aria-label="Samuel Oguntona.">
              <span ref={lineOneRef} className={styles.heroLine} aria-hidden="true">
                {FIRST_NAME.map((char, idx) => (
                  <span key={`f-${idx}`} className={styles.letterMask}>
                    <span
                      className={styles.letterRise}
                      style={{ "--char-idx": idx } as CSSProperties}
                    >
                      {char}
                    </span>
                  </span>
                ))}
              </span>
              <span ref={lineTwoRef} className={`${styles.heroLine} ${styles.heroLineSecond}`} aria-hidden="true">
                {LAST_NAME.map((char, idx) => (
                  <span key={`l-${idx}`} className={styles.letterMask}>
                    <span
                      className={styles.letterRise}
                      style={{ "--char-idx": idx + FIRST_NAME.length } as CSSProperties}
                    >
                      {char}
                    </span>
                  </span>
                ))}
              </span>
            </h1>
            <p className={styles.role}>
              I build software and investigate the systems underneath.
            </p>
            <p className={styles.support}>
              Year 3 Information Systems student at OAU building The Middleman, shipping hackathon
              builds like CampusShift and Unhook, and studying Linux, cloud infrastructure,
              security, and AI systems from the ground up.
            </p>
            <div className={styles.heroLinks}>
              <a className={styles.cta} href="#work">
                See my projects
              </a>
              <a className={styles.ctaSecondary} href="#build-log">
                <span>2026 Wrapped</span>
                <span className="link-arrow" data-dir="down" aria-hidden="true">
                  ↓
                </span>
              </a>
            </div>
          </div>
          <HeroPortrait />
        </div>
      </section>
      <div className={styles.bench}>
        <WorkStrip />
      </div>
    </>
  );
}
