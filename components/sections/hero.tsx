import { Clock3, Headphones, Mic2, Radio, Sparkles } from "lucide-react";
import { RecDate } from "@/components/rec-date";
import { HeroStage, MotionToggle, RecordReplay, SingLink } from "./hero-stage";
import { VinylRecord } from "./vinyl-record";
import { levels } from "./waveform";
import styles from "./hero.module.css";

function RecordingArtwork() {
  return (
    <div data-artwork="" className="relative mx-auto w-[91%] max-w-[28rem] before:block before:pt-[42%] lg:mr-2 lg:w-[96%] lg:max-w-none">
      <div className={styles.sleeve}>
        <VinylRecord className={styles.record} />
        <RecordReplay />
      </div>
      <Sparkles className={`${styles.spark} absolute left-[7%] top-[11%] size-10 -rotate-12 fill-surprise md:size-14`} aria-hidden="true" />
      <div className="pop-shadow relative rotate-[4deg] border-[3px] border-foreground bg-background p-4 md:p-6">
        <div className="flex items-center justify-between border-b-2 border-foreground pb-3">
          <RecDate />
          <span className="flex items-center gap-2 font-mono text-sm font-bold">
            <span className={`${styles.lamp} size-2.5 rounded-full bg-primary`} />REC
            <MotionToggle />
          </span>
        </div>
        <svg data-waveform="" viewBox="0 0 306 102" className={`${styles.waveform} my-2 w-full fill-primary`} aria-hidden="true">
          {levels.map((height, index) => (
            <rect
              key={index}
              x={index * 6 + 1}
              y={(102 - height) / 2}
              width="4"
              height={height}
              style={{ animationDelay: `-${index * 43 + (index % 4) * 29}ms` }}
            />
          ))}
        </svg>
        <div className="flex items-center justify-between border-t-2 border-foreground pt-3">
          <span className="font-heading text-sm font-black tracking-wide md:text-base">VOCAL TAKE 03</span>
          <div className="flex items-end gap-1" aria-hidden="true">
            {[8, 16, 12, 20, 10, 24, 14].map((height, index) => (
              <span key={index} className="w-1 bg-foreground" style={{ height }} />
            ))}
          </div>
        </div>
      </div>
      <div className={`${styles.sticker} font-heading`}>
        <span><b>MIX</b>まで</span>おまかせ
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <HeroStage>
      <div className="wave-grid absolute inset-0 opacity-[0.04]" aria-hidden="true" />
      <div className="relative mx-auto w-full max-w-7xl px-4 py-8 md:px-8 md:py-12 lg:pt-[clamp(2rem,6vh,5rem)]">
        <div className="grid items-center gap-y-8 lg:grid-cols-[57%_43%]">
          <div>
            <p className="pop-shadow-sm w-fit -rotate-2 border-2 border-foreground bg-surprise px-3 py-1.5 font-heading text-xs font-black uppercase tracking-wider md:text-sm">
              Your song. Your voice.
            </p>
            <h1 id="hero-heading" className="mt-8 font-heading font-black leading-[0.95] md:mt-9">
              <span className="block whitespace-nowrap text-[14.8vw] tracking-[-0.065em] lg:text-[min(9.45vw,7.75rem)]">歌うだけで、</span>
              <span className="mt-1 block whitespace-nowrap">
                <span className={styles.song}>一曲</span>
                <span className="ml-1 text-[10.5vw] tracking-[-0.06em] lg:text-[min(6.35vw,5.25rem)]">になる。</span>
              </span>
            </h1>
            <p className="mt-6 text-base font-bold leading-relaxed sm:text-lg lg:mr-8 xl:text-xl">
              <span className="block">好きな曲を、自分の声で。</span>
              <span className="inline-block">録音もミックスも一緒に進むから、</span>
              <span className="inline-block">あなたはマイクの前で歌うだけ。</span>
            </p>
            <p className="mt-3 max-w-xl text-sm font-semibold leading-relaxed text-foreground/75 lg:mr-8 xl:text-base">
              <span className="block text-balance">東京・板橋の歌ってみたレコーディングスタジオ。</span>
              <span className="inline-block">録音からミックス・マスタリングまで、</span>
              <span className="inline-block">エンジニア付きで一緒に仕上げます。</span>
            </p>
            <div className="mt-6 flex flex-col items-center gap-3 sm:flex-row sm:gap-8 md:mt-8">
              <SingLink className="press-key w-full bg-primary px-7 py-4 font-heading text-lg font-black sm:w-auto md:min-h-16 md:min-w-64 md:text-xl" />
              <a href="#session" className="inline-flex min-h-11 items-center justify-center font-heading text-base font-bold underline underline-offset-4 hover:decoration-2 focus-visible:outline-4 focus-visible:outline-offset-4">
                どうやって作る？
              </a>
            </div>
          </div>
          <RecordingArtwork />
        </div>
        <ul className="mt-20 grid grid-cols-2 gap-y-4 border-t border-foreground/40 pt-6 text-xs font-bold sm:grid-cols-4 sm:text-sm lg:mt-12 lg:pt-7 lg:text-base [&>li]:flex [&>li]:items-center [&>li]:justify-center [&>li]:gap-2 [&>li:nth-child(even)]:border-l sm:[&>li+li]:border-l [&_svg]:size-4 lg:[&_svg]:size-5">
          <li><Mic2 aria-hidden="true" />歌うだけでOK</li>
          <li><Radio aria-hidden="true" />録音＋MIX</li>
          <li><Clock3 aria-hidden="true" />当日完成</li>
          <li><Headphones aria-hidden="true" />聴きながら帰れる</li>
        </ul>
      </div>
    </HeroStage>
  );
}
