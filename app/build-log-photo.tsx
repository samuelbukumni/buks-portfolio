"use client";

import Image from "next/image";
import { useEffect, useRef, type CSSProperties } from "react";
import styles from "./build-log.module.css";

export interface FramedPhoto {
  src: string;
  alt: string;
  cursiveNote: string;
  stamp: string;
  objectPosition?: string;
  priority?: "primary" | "secondary";
  width?: number;
  height?: number;
}

export function SignaturePhotoGallery({
  photos,
  onOpenPhoto,
}: {
  photos: FramedPhoto[];
  onOpenPhoto: (photo: FramedPhoto) => void;
  reducedMotion?: boolean;
}) {
  const isFeaturedPair = photos.length === 2 && photos[0]?.priority === "primary";

  return (
    <div
      className={styles.signatureGallery}
      data-layout={isFeaturedPair ? "solo-lead" : photos.length === 1 ? "single" : "pair"}
    >
      {photos.map((photo, idx) => (
        <figure
          key={photo.src}
          className={styles.signatureFrame}
          data-priority={photo.priority ?? "secondary"}
        >
          <button
            type="button"
            className={styles.signatureTrigger}
            data-cursor="photo"
            onClick={(event) => {
              event.stopPropagation();
              onOpenPhoto(photo);
            }}
          >
            <span className={styles.frameCornerTL} aria-hidden="true" />
            <span className={styles.frameCornerTR} aria-hidden="true" />
            <span className={styles.frameCornerBL} aria-hidden="true" />
            <span className={styles.frameCornerBR} aria-hidden="true" />

            <div className={styles.signatureHeader} aria-hidden="true">
              <span className={styles.signatureStamp}>
                <i className={styles.signatureDot} />
                {photo.stamp}
              </span>
              <span className={styles.signatureIndex}>0{idx + 1}</span>
            </div>

            <div className={styles.signatureViewport}>
              <Image
                src={photo.src}
                alt={photo.alt}
                width={photo.width ?? 1024}
                height={photo.height ?? 768}
                sizes={
                  isFeaturedPair && idx === 0
                    ? "(max-width: 720px) 88vw, 420px"
                    : "(max-width: 720px) 88vw, 340px"
                }
                style={
                  photo.objectPosition
                    ? ({ objectPosition: photo.objectPosition } as CSSProperties)
                    : undefined
                }
              />
            </div>

            <span className={styles.signatureCaption}>
              <span className={styles.cursiveLine}>{photo.cursiveNote}</span>
              <span className="sr-only"> — enlarge photo</span>
            </span>
          </button>
        </figure>
      ))}
    </div>
  );
}

export function SignaturePhotoLightbox({
  photo,
  onClose,
}: {
  photo: FramedPhoto | null;
  onClose: () => void;
}) {
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!photo) return;
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }
      if (event.key === "Tab" && frameRef.current) {
        const focusable = Array.from(
          frameRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
          ),
        );
        if (!focusable.length) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
      previousFocus?.focus();
    };
  }, [onClose, photo]);

  if (!photo) return null;

  return (
    <div
      className={styles.lightboxBackdrop}
      role="dialog"
      aria-modal="true"
      aria-label={photo.cursiveNote}
      onClick={onClose}
    >
      <div
        ref={frameRef}
        className={styles.lightboxFrame}
        onClick={(event) => event.stopPropagation()}
      >
        <span className={styles.frameCornerTL} aria-hidden="true" />
        <span className={styles.frameCornerTR} aria-hidden="true" />
        <span className={styles.frameCornerBL} aria-hidden="true" />
        <span className={styles.frameCornerBR} aria-hidden="true" />

        <div className={styles.lightboxTop}>
          <span className={styles.signatureStamp}>
            <i className={styles.signatureDot} aria-hidden="true" />
            {photo.stamp}
          </span>
          <button
            ref={closeBtnRef}
            type="button"
            className={styles.lightboxClose}
            onClick={onClose}
            aria-label="Close enlarged photo"
          >
            Close ×
          </button>
        </div>

        <div className={styles.lightboxImageWrap}>
          <Image
            src={photo.src}
            alt={photo.alt}
            width={photo.width ?? 1400}
            height={photo.height ?? 1050}
            sizes="92vw"
            priority
          />
        </div>

        <div className={styles.lightboxFooter}>
          <p className={styles.lightboxCursive}>{photo.cursiveNote}</p>
          <span className={styles.lightboxByline}>— bukssamuel · 2026</span>
        </div>
      </div>
    </div>
  );
}
