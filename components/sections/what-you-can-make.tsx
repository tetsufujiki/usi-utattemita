"use client";

import { useEffect, useRef } from "react";
import { AudioLines, CircleStop, Clapperboard, Headphones, Mic2, SlidersHorizontal } from "lucide-react";
import { TrackHeading } from "./track-heading";
import styles from "./feeling-type.module.css";

const moments = [
  { icon: Mic2, word: "歌う", sub: "マイクの前へ", color: "bg-primary" },
  { icon: CircleStop, word: "録る", sub: "エンジニアと", color: "bg-surprise" },
  { icon: SlidersHorizontal, word: "整う", sub: "声がクリアに", color: "bg-secondary" },
  { icon: Headphones, word: "なじむ", sub: "伴奏と合わせる", color: "bg-accent" },
  { icon: AudioLines, word: "完成", sub: "自分の一曲", color: "bg-primary" },
  { icon: Clapperboard, word: "撮れる", sub: "必要なら動画も", color: "bg-surprise" },
];

export function WhatYouCanMake() {
  const section = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!section.current || !("IntersectionObserver" in window)) return;

    // Keep the beat across rows, but don't start offscreen cards on mobile.
    let nextBeat = 0;
    const observer = new IntersectionObserver((entries) => {
      const now = performance.now();
      for (const entry of entries) {
        const item = entry.target as HTMLElement;
        if (!entry.isIntersecting) {
          item.dataset.beat = "ready";
        } else if (entry.intersectionRatio >= 0.3 && item.dataset.beat !== "play") {
          nextBeat = Math.max(now, nextBeat);
          item.style.setProperty("--delay", `${nextBeat - now}ms`);
          item.dataset.beat = "play";
          nextBeat += item.hasAttribute("data-accent") ? 260 : 145;
        }
      }
      if (!section.current?.querySelector('[data-beat="play"]')) nextBeat = 0;
    }, { rootMargin: "-80px 0px 0px", threshold: [0, 0.3] });

    for (const item of section.current.querySelectorAll("article, p[lang=en]")) observer.observe(item);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={section} id="feeling" aria-labelledby="feeling-heading" className="overflow-clip bg-background pt-16 md:pt-24">
      <div className="px-4 md:px-8">
        <div className="mx-auto w-full max-w-7xl">
          <TrackHeading
            id="feeling-heading"
            variant="feeling"
            number="01"
            title="Feeling"
            subtitle="声が、曲になっていく。"
            description="歌った声を整えて、伴奏と合わせます。"
          />
          <div className={styles.sleeves}>
            {moments.map(({ icon: Icon, word, sub, color }, index) => (
              <article key={word} className={styles.slot} data-accent={word === "完成" || undefined}>
                <div className={`${styles.print} ${color} font-black`}>
                  <div className={styles.mark}>
                    <Icon aria-hidden="true" strokeWidth={2.25} />
                    <span className="font-mono font-bold">0{index + 1}</span>
                  </div>
                  <h3 className={`font-heading ${word.length === 3 ? styles.long : ""}`}>{word}</h3>
                  <p>{sub}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
      <p lang="en" className={styles.line}>
        <span>YOU SING.</span>{" "}<span>WE MAKE IT A <b>TRACK.</b></span>
      </p>
    </section>
  );
}
