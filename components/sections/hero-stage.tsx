"use client";

import { MicVocal, Pause, Play } from "lucide-react";
import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import styles from "./hero.module.css";

type Phase = "waiting" | "intro" | "groove" | "stowed" | "replay" | "cta";

const Motion = createContext({
  canReplay: false,
  paused: false,
  replay: () => {},
  sing: () => {},
  toggle: () => {},
});

export function HeroStage({ children }: { children: ReactNode }) {
  const stage = useRef<HTMLElement>(null);
  const [phase, setPhase] = useState<Phase>("waiting");
  const [visible, setVisible] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const hero = stage.current;
    const artwork = hero?.querySelector("[data-artwork]");
    const waveform = artwork?.querySelector("[data-waveform]");
    if (!hero || !artwork || !waveform || !("IntersectionObserver" in window)) return;

    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const settle = () => setPhase("groove");
    // Anchor navigation leaves the scroll-padding strip under the sticky header.
    const inset = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.target === artwork) setVisible(entry.isIntersecting);
        if (paused || preference.matches) continue;

        if (entry.target === hero && !entry.isIntersecting) {
          setPhase("stowed");
        }
        if (entry.target === waveform && entry.isIntersecting) {
          setPhase(current => current === "waiting" ? "intro" : current);
        }
      }
    }, { rootMargin: `-${inset + 1}px 0px 0px` });

    observer.observe(hero);
    observer.observe(artwork);
    observer.observe(waveform);
    preference.addEventListener("change", settle);
    return () => {
      observer.disconnect();
      preference.removeEventListener("change", settle);
    };
  }, [paused]);

  useEffect(() => {
    const artwork = stage.current?.querySelector<HTMLElement>("[data-artwork]");
    if (!artwork || !visible || paused || (phase !== "groove" && phase !== "stowed")) return;

    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    function update() {
      frame = 0;
      if (!artwork || preference.matches) return;

      // In the stacked layout let the record enter the screen before tucking it away.
      const { top, height } = artwork.getBoundingClientRect();
      const start = Math.min(window.innerHeight / 3, top + window.scrollY - 32);
      const travel = Math.min(height * 0.45, Math.max(1, start));
      const progress = Math.max(0, Math.min(1, (start - top) / travel));

      if (phase === "stowed") {
        // Stay inside the sleeve until the artwork is back in view.
        if (progress < 0.25) setPhase("intro");
        return;
      }
      artwork.style.setProperty("--tuck", String(progress));
      if (progress === 1) setPhase("stowed");
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }

    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      artwork.style.removeProperty("--tuck");
    };
  }, [phase, visible, paused]);

  const canReplay = phase === "groove" && !paused;
  const hit = phase === "intro" || phase === "replay" || phase === "cta";

  return (
    <section
      ref={stage}
      aria-labelledby="hero-heading"
      className={`${styles.stage} relative overflow-hidden border-b-2 border-foreground bg-secondary`}
      data-phase={phase}
      data-hit={hit}
      data-still={paused || (!visible && phase !== "cta")}
      onAnimationEnd={(event) => {
        if (hit && event.target === event.currentTarget) setPhase("groove");
      }}
    >
      <Motion.Provider value={{
        canReplay,
        paused,
        replay: () => { if (canReplay) setPhase("replay"); },
        sing: () => setPhase("cta"),
        toggle: () => {
          setPhase("groove");
          setPaused(value => !value);
        },
      }}>
        {children}
      </Motion.Provider>
    </section>
  );
}

export function SingLink({ className }: { className: string }) {
  const { paused, sing } = useContext(Motion);
  const pending = useRef<number | null>(null);

  useEffect(() => () => {
    if (pending.current !== null) window.clearTimeout(pending.current);
  }, []);

  return (
    <a
      href="#feeling"
      className={className}
      onClick={event => {
        if (
          event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey ||
          event.shiftKey || event.altKey || paused ||
          window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ) return;

        event.preventDefault();
        if (pending.current !== null) return;
        const hash = event.currentTarget.hash;
        sing();
        // Leave just enough time for the vinyl to crest before following the anchor.
        pending.current = window.setTimeout(() => {
          pending.current = null;
          // The header can scroll back to the top without clearing #feeling.
          if (window.location.hash === hash) {
            document.getElementById(hash.slice(1))?.scrollIntoView();
          } else {
            window.location.hash = hash;
          }
        }, 320);
      }}
    >
      <MicVocal className="size-6" strokeWidth={2.5} aria-hidden="true" />
      歌ってみたい
    </a>
  );
}

export function RecordReplay() {
  const { canReplay, replay } = useContext(Motion);
  return (
    <button
      type="button"
      className={styles.replay}
      aria-label="レコードが飛び出す演出をもう一度見る"
      aria-disabled={!canReplay}
      tabIndex={canReplay ? 0 : -1}
      onClick={replay}
    />
  );
}

export function MotionToggle() {
  const { paused, toggle } = useContext(Motion);
  const label = paused ? "アニメーションを再開" : "アニメーションを一時停止";
  const Icon = paused ? Play : Pause;
  return (
    <button
      type="button"
      className={styles.toggle}
      aria-label={label}
      title={label}
      onClick={toggle}
    >
      <Icon size={14} fill="currentColor" aria-hidden="true" />
    </button>
  );
}
