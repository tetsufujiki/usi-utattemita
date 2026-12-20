import { TrackHeading } from "./track-heading";
import Image from "next/image";
import { LockKeyhole, UserRoundCheck } from "lucide-react";
import styles from "./about-studio.module.css";

const STUDIO_TITLE = "About studio";
const STUDIO_URL = "https://rec.united-studio.com/";

export function AboutStudio() {
  return (
    <section
      id="about-studio"
      aria-labelledby="about-studio-heading"
      className="overflow-clip bg-background py-16 md:py-24"
    >
      <div className={styles.spread}>
        <div className={styles.heading}>
          <TrackHeading
            id="about-studio-heading"
            variant="studio"
            number="05"
            title={
              <span className={styles.lettering} data-title={STUDIO_TITLE}>
                {STUDIO_TITLE}
              </span>
            }
            subtitle="ここで録ります。"
          />
        </div>

        <div className={styles.photos}>
          <figure className={styles.booth}>
            <Image
              src="/images/DSCF3309.jpg"
              alt="マイクとソファを備えた明るい録音ブース"
              fill
              sizes="(min-width: 1600px) 860px, (min-width: 960px) 58vw, 100vw"
              className="object-cover"
            />
            <figcaption>Recording room</figcaption>
          </figure>
          <figure className={styles.control}>
            <Image
              src="/images/DSCF3209.jpg"
              alt="モニターと音響機器が並ぶスタジオのコントロールルーム"
              fill
              sizes="(min-width: 1600px) 344px, (min-width: 960px) 24vw, 45vw"
              className="object-cover"
            />
            <figcaption>Control room</figcaption>
          </figure>
        </div>

        <div className={styles.copy}>
          <p className="max-w-xl text-base font-semibold leading-relaxed md:text-lg">
            <span className="block text-balance">東京・板橋の完全予約制プライベートスタジオ。</span>
            <span className="inline-block">録音からミックスまで、</span><span className="inline-block">同じエンジニアが担当します。</span>
          </p>

          <ul className="mt-7 flex flex-wrap gap-2 text-sm font-bold">
            <li className="flex items-center gap-2 bg-surprise px-3 py-2">
              <LockKeyhole className="size-4" aria-hidden="true" />
              完全予約制
            </li>
            <li className="flex items-center gap-2 bg-secondary px-3 py-2">
              <UserRoundCheck className="size-4" aria-hidden="true" />
              同じ担当者が対応
            </li>
          </ul>

          <a
            href={STUDIO_URL}
            className="mt-8 inline-block border-b-2 border-foreground pb-1 text-sm font-bold transition-colors hover:text-primary focus-visible:outline-4 focus-visible:outline-offset-4 md:text-base"
          >
            予約する前に、スタジオについて詳しく見る
          </a>
          <p className="mt-4 text-sm font-medium leading-relaxed text-muted-foreground">
            <a href="https://studio.united-studio.com/vocal-recording" className="inline-flex min-h-11 items-center text-balance underline decoration-foreground/40 underline-offset-4 transition-colors hover:text-primary focus-visible:outline-4 focus-visible:outline-offset-4">
              ボーカルのみのレコーディングをお考えの方へ
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
