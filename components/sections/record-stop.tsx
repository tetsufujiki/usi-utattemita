"use client";

import { useEffect, useRef } from "react";
import { VinylRecord } from "./vinyl-record";
import styles from "./final-cta.module.css";

export function RecordStop() {
  const stop = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const marker = stop.current;
    const section = marker?.closest("section");
    if (!marker || !section || !("IntersectionObserver" in window)) return;

    // Observe the fixed punctuation slot, not the moving vinyl.
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.intersectionRatio >= 0.95) {
          // The buttons can stack and the note can wrap. Measure the actual pink edge.
          const floor = section.getBoundingClientRect().bottom - entry.boundingClientRect.bottom;
          marker.style.setProperty("--floor", `${floor}px`);
          marker.dataset.phase = "drop";
        } else if (!entry.isIntersecting && entry.boundingClientRect.top > 0) {
          // Re-arm only after scrolling back up past the closing line.
          marker.dataset.phase = "waiting";
        }
      }
    }, { threshold: [0, 0.95] });

    observer.observe(marker);
    return () => observer.disconnect();
  }, []);

  return (
    <span className={styles.stop} ref={stop}>
      。
      <VinylRecord className={styles.record} />
    </span>
  );
}
