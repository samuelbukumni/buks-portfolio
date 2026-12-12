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
}

export function SignaturePhotoGallery({
  photos,
  onOpenPhoto,
  reducedMotion,
}: {
  photos: FramedPhoto[];
  onOpenPhoto: (photo: FramedPhoto) => void;
  reducedMotion: boolean;
}) {
  const hoverTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (hoverTimerRef.current) clearTimeout(hoverTimerRef.current);
    };
  }, []);

  const startHoverIntent = (photo: FramedPhoto) => {
    if (reducedMotion) return;
    if (typeof window !== "undefined" && !window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
      return;
    }
    if (hoverTimerRef.current) clearTimeout(hoverTimerRef.current);
    hoverTimerRef.current = setTimeout(() => {
      onOpenPhoto(photo);
    }, 900);
  };

  const cancelHoverIntent = () => {
    if (hoverTimerRef.current) {
      clearTimeout(hoverTimerRef.current);
      hoverTimerRef.current = null;
    }
  };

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
              cancelHoverIntent();
              onOpenPhoto(photo);
            }}
            onMouseEnter={() => startHoverIntent(photo)}
            onMouseLeave={cancelHoverIntent}
            aria-label={`Inspect photo: ${photo.cursiveNote}`}
          >
            <span className={styles.frameCornerTL} aria-hidden="true" />
            <span className={styles.frameCornerTR} aria-hidden="true" />
            <span className={styles.frameCornerBL} aria-hidden="true" />
            <span className={styles.frameCornerBR} aria-hidden="true" />

            <div className={styles.signatureHeader}>
              <span className={styles.signatureStamp}>
                <i className={styles.signatureDot} aria-hidden="true" />
                {photo.stamp}
              </span>
              <span className={styles.signatureIndex}>0{idx + 1}</span>
            </div>

            <div className={styles.signatureViewport}>
              <Image
                src={photo.src}
                alt={photo.alt}
                width={900}
                height={700}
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

            <figcaption className={styles.signatureCaption}>
              <span className={styles.cursiveLine}>{photo.cursiveNote}</span>
            </figcaption>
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
  useEffect(() => {
    if (!photo) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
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
            width={1400}
            height={1100}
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
