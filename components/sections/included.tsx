import { TrackHeading } from "./track-heading";
import { CalendarDays, Sparkle } from "lucide-react";
import { priceDisplay } from "@/lib/price-display";

const rates = [
  { day: "平日", price: "14,000" },
  { day: "土日祝", price: "18,000" },
];
const TWO_HOUR_CALENDAR_URL = "https://reserve.united-studio.com/book?plan=9d4360eb-70d2-490c-82ec-970da927c1e3";

const hourly = priceDisplay(Date.now(), process.env.USI_STAGE, process.env.USI_PRICE_PREVIEW) === "new"
  || process.env.USI_BUILD_FEBRUARY === "1";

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
          {hourly ? (
            <p className="mt-5 text-sm font-medium leading-relaxed sm:text-base">
              15:30までに開始する場合の通常料金（税込）
            </p>
          ) : (
            <p className="mt-5 text-sm font-medium leading-relaxed sm:text-base">
              <span className="inline-block">上記は17時前に開始する場合の料金です。</span>
              <strong className="inline-block">17時以降の開始はどちらも＋2,000円。</strong>
            </p>
          )}
          <p className="mt-7 flex -rotate-1 items-center justify-center gap-[2cqi] bg-surprise py-[2cqi] font-heading text-[4.9cqi] leading-none font-black tracking-tight sm:mt-10">
            <Sparkle className="size-[.85em] fill-current" aria-hidden="true" />
            {hourly ? (
              <span>
                <span className="block text-[clamp(.875rem,3.8cqi,1.5rem)]">初回LINEクーポンで2,000円OFF</span>
                <span className="mt-[1.5cqi] block">平日 2時間 <strong className="text-[1.8em] tracking-[-0.055em]">12,000</strong>円〜<span className="text-[.8em]">（税込）</span></span>
              </span>
            ) : (
              <span>初回LINEクーポンで<strong className="mx-[.06em] text-[1.65em] tracking-[-0.055em]">2,000</strong>円OFF</span>
            )}
            <Sparkle className="size-[.85em] fill-current" aria-hidden="true" />
          </p>
          <p className="mt-6 text-sm font-bold sm:mt-9 sm:text-lg">
            <span className="block sm:inline">エンジニア付き</span>
            <span className="sm:ml-4 sm:border-l-2 sm:border-foreground sm:pl-4">録音・ミックス・マスタリング込み</span>
          </p>
          {hourly && (
            <p className="mt-3 text-sm leading-relaxed sm:text-base">
              <strong className="inline-block">ご予約は2時間から。</strong>
              <span className="inline-block">料金は1時間ごとに計算します。</span>
            </p>
          )}
          <a href={TWO_HOUR_CALENDAR_URL} data-booking-position="price_2h_calendar" target="_blank" rel="noopener noreferrer" className="press-key mx-auto mt-6 max-w-sm bg-primary px-2 py-4 font-heading text-base font-black sm:text-lg">
            <CalendarDays className="size-5 shrink-0" strokeWidth={2.5} aria-hidden="true" />
            2時間の空き状況を見る
          </a>
          <p className="mt-4 text-sm font-medium text-muted-foreground">
            {hourly ? "詳しい料金は予約ページで確認できます。" : "空き状況を見るだけでも大丈夫です。"}
          </p>
        </div>
      </div>
    </section>
  );
}
