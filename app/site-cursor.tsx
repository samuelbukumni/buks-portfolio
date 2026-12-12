"use client";
import { useEffect, useRef } from "react";
import styles from "./site-cursor.module.css";

export default function SiteCursor() {
  const cursor = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const root = document.documentElement;
    let frame = 0;
    let x = 0;
    let y = 0;

    const hide = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      root.removeAttribute("data-custom-cursor");
      if (cursor.current) {
        cursor.current.dataset.visible = "false";
        cursor.current.dataset.pressed = "false";
        cursor.current.dataset.mode = "default";
      }
    };

    const move = (event: PointerEvent) => {
      if (!fine.matches || event.pointerType !== "mouse") {
        hide();
        return;
      }
      const target = event.target instanceof Element ? event.target : null;
      if (target?.closest('input,textarea,select,[contenteditable="true"]')) {
        hide();
        return;
      }

      x = event.clientX;
      y = event.clientY;

      if (cursor.current) {
        const customHost = target?.closest("[data-cursor]");
        const customMode = customHost?.getAttribute("data-cursor");
        if (customMode) {
          cursor.current.dataset.mode = customMode;
        } else if (target?.closest('a,button,[role="button"]')) {
          cursor.current.dataset.mode = "interactive";
        } else {
          cursor.current.dataset.mode = "default";
        }
      }

      if (!frame) {
        frame = requestAnimationFrame(() => {
          frame = 0;
          if (cursor.current) {
            cursor.current.style.transform = `translate3d(${x}px,${y}px,0)`;
            cursor.current.dataset.visible = "true";
            root.dataset.customCursor = "true";
          }
        });
      }
    };

    const press = () => {
      if (cursor.current) cursor.current.dataset.pressed = "true";
    };
    const release = () => {
      if (cursor.current) cursor.current.dataset.pressed = "false";
    };
    const leave = (event: PointerEvent) => {
      if (!event.relatedTarget) hide();
    };
    const visibility = () => {
      if (document.hidden) hide();
    };

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerdown", press);
    window.addEventListener("pointerup", release);
    window.addEventListener("pointerout", leave);
    window.addEventListener("blur", hide);
    document.addEventListener("visibilitychange", visibility);
    fine.addEventListener("change", hide);

    return () => {
      cancelAnimationFrame(frame);
      hide();
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", press);
      window.removeEventListener("pointerup", release);
      window.removeEventListener("pointerout", leave);
      window.removeEventListener("blur", hide);
      document.removeEventListener("visibilitychange", visibility);
      fine.removeEventListener("change", hide);
    };
  }, []);

  return (
    <div
      ref={cursor}
      className={styles.cursor}
      aria-hidden="true"
      data-visible="false"
      data-mode="default"
    >
      <span className={styles.ring} />
      <span className={styles.dot} />
      <span className={styles.clue} />
    </div>
  );
}
