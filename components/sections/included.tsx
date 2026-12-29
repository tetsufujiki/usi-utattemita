import { TrackHeading } from "./track-heading";
import { CalendarDays, Sparkle } from "lucide-react";

const rates = [
  { day: "平日", price: "14,000" },
  { day: "土日祝", price: "18,000" },
];
const TWO_HOUR_CALENDAR_URL = "https://reserve.united-studio.com/book?plan=9d4360eb-70d2-490c-82ec-970da927c1e3";

export function Included() {
  return (
    <section id="included" aria-labelledby="included-heading" className="overflow-clip border-b border-foreground/20 bg-background px-4 py-16 md:px-8 md:py-24">
      <div className="mx-auto w-full max-w-7xl">
        <TrackHeading
          id="included-heading"
          variant="price"
          number="04"
          title="Price & flow"
          subtitle="決める前に、ちゃんと見られる。"
        />
        <div className="@container mx-auto mt-10 max-w-5xl text-center md:mt-16">
          <dl className="grid grid-cols-2 divide-x-2 divide-foreground font-heading font-black">
            {rates.map(({ day, price }) => (
              <div key={day}>
                <dt className="text-[clamp(1rem,3.2cqi,2rem)]">{day} <span className="text-[.82em]">2時間</span></dt>
                <dd className="mt-2 text-[11cqi] leading-none tracking-[-0.065em] tabular-nums">
                  {price}<span className="ml-[.1em] text-[.42em]">円〜</span>
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-5 text-sm font-medium leading-relaxed sm:text-base">
            <span className="inline-block">上記は17時前に開始する場合の料金です。</span>
            <strong className="inline-block">17時以降の開始はどちらも＋2,000円。</strong>
          </p>
          <p className="mt-7 flex -rotate-1 items-center justify-center gap-[2cqi] bg-surprise py-[2cqi] font-heading text-[4.9cqi] leading-none font-black tracking-tight sm:mt-10">
            <Sparkle className="size-[.85em] fill-current" aria-hidden="true" />
            <span>初回LINEクーポンで<strong className="mx-[.06em] text-[1.65em] tracking-[-0.055em]">2,000</strong>円OFF</span>
            <Sparkle className="size-[.85em] fill-current" aria-hidden="true" />
          </p>
          <p className="mt-6 text-sm font-bold sm:mt-9 sm:text-lg">
            <span className="block sm:inline">エンジニア付き</span>
            <span className="sm:ml-4 sm:border-l-2 sm:border-foreground sm:pl-4">録音・ミックス・マスタリング込み</span>
          </p>
          <a href={TWO_HOUR_CALENDAR_URL} data-booking-position="price_2h_calendar" target="_blank" rel="noopener noreferrer" className="press-key mx-auto mt-6 max-w-sm bg-primary px-2 py-4 font-heading text-base font-black sm:text-lg">
            <CalendarDays className="size-5 shrink-0" strokeWidth={2.5} aria-hidden="true" />
            2時間の空き状況を見る
          </a>
          <p className="mt-4 text-sm font-medium text-muted-foreground">空き状況を見るだけでも大丈夫です。</p>
        </div>
      </div>
    </section>
  );
}
