import { CalendarDays, MessageCircle } from "lucide-react";
import { RecordStop } from "./record-stop";
import { levels } from "./waveform";
import styles from "./final-cta.module.css";

// Echo the recording card in a single static path on each side.
const bars = levels.map((height, i) => `M${i * 6 + 3} ${(102 - height) / 2}v${height}`).join("");

function VoiceWave() {
  return (
    <svg aria-hidden="true" viewBox="0 0 306 102" preserveAspectRatio="none">
      <path d={bars} stroke="currentColor" strokeWidth="4" />
    </svg>
  );
}

const RESERVE_URL = "https://reserve.united-studio.com";
const LINE_URL = "https://page.line.me/568repew";

export function FinalCta() {
  return (
    <section aria-labelledby="final-heading" className="overflow-clip bg-primary px-4 py-20 md:px-8 md:py-28">
      <div className="@container relative mx-auto w-full max-w-5xl text-center">
        <p className="mx-auto w-fit -rotate-2 border-2 border-foreground bg-surprise px-4 py-2 font-heading text-sm font-black pop-shadow-sm">READY WHEN YOU ARE</p>
        <h2 id="final-heading" className="mt-9 font-heading text-[min(14.5cqi,9rem)] font-black leading-[1.04] tracking-[-0.06em]">
          <span className={styles.voice}><VoiceWave />その声、<VoiceWave /></span>
          <span className={styles.line}>
            録ってみよう<RecordStop />
          </span>
        </h2>
        <div className="mx-auto mt-10 flex max-w-xl flex-col justify-center gap-4 sm:flex-row">
          <a href={RESERVE_URL} target="_blank" rel="noopener noreferrer" className="press-key bg-foreground px-6 py-4 text-center font-heading text-lg font-black text-background [--base:var(--background)]">
            <CalendarDays className="size-5" strokeWidth={2.5} aria-hidden="true" />
            空き状況・料金を見る
          </a>
          <a href={LINE_URL} target="_blank" rel="noopener noreferrer" className="press-key bg-background px-6 py-4 font-heading font-black">
            <MessageCircle className="size-5" aria-hidden="true" />
            LINEで相談する
          </a>
        </div>
        <p className="mt-6 text-sm font-bold">予約システムへ移動します。見るだけでも大丈夫です。</p>
      </div>
    </section>
  );
}
