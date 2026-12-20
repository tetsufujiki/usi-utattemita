import { TrackHeading } from "./track-heading";
import { CancellationAnswer } from "@/components/cancellation-answer"
import { ChevronDown } from "lucide-react";

const faqs = [
  { q: "何を用意すればいい？", a: <>歌いたい曲の伴奏音源をご用意ください。ご予約確定後に<a href="https://reserve.united-studio.com/account/files" className="font-semibold underline underline-offset-4">マイページ</a>から音源や歌詞を送っておくと、当日の録音がスムーズです。USBメモリでの持ち込みもOK。飲み水もあると安心です。</> },
  { q: "歌に自信がなくても大丈夫？", a: "大丈夫です。歌い方や、どの録音を使うかは一緒に決めます。録音前に練習したい方は、ボイストレーニングもご相談ください。" },
  { q: "ひとりでも行ける？", a: "ひとりで来る女性が、お客様の半数以上です。付き添いの方と来ても大丈夫です。" },
  { q: "何時間予約すればいい？", a: "1曲なら2時間がおすすめです。何曲か録りたい方や、じっくり歌いたい方は長めの枠をどうぞ。" },
  { q: "動画も撮れる？", a: "スマホでも、スタジオのミラーレスカメラでも撮れます。スマホスタンドと照明もあります。" },
  { q: "予約の変更・キャンセルはできますか？", a: <CancellationAnswer /> },
];

export function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-heading" className="overflow-clip bg-secondary px-4 py-16 md:px-8 md:py-24">
      <div className="mx-auto w-full max-w-4xl">
        <div className="flex items-end justify-between gap-4">
          <div className="flex-1">
            <TrackHeading
              id="faq-heading"
              variant="faq"
              number="06"
              title="Small FAQ"
              subtitle="ちょっとだけ、確認。"
            />
          </div>
          <span className="hidden -rotate-3 border-2 border-foreground bg-surprise px-3 py-1 font-heading text-sm font-black md:block">{faqs.length} QUESTIONS</span>
        </div>
        <div className="mt-8 divide-y divide-foreground/40 border-y border-foreground/60 md:mt-10">
          {faqs.map((faq) => (
            <details key={faq.q} className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3 py-5 font-heading font-black focus-visible:outline-4 focus-visible:outline-offset-2 md:py-6 md:text-lg [&::-webkit-details-marker]:hidden">
                <span className="text-balance">{faq.q}</span>
                <ChevronDown className="size-5 shrink-0 transition-transform group-open:rotate-180" aria-hidden="true" />
              </summary>
              <div className="max-w-2xl pb-6 text-sm font-medium leading-relaxed md:text-base">{faq.a}</div>
            </details>
          ))}
        </div>
        <div className="mt-8 text-center">
          <a href="https://rec.united-studio.com/faq" className="inline-block border-b-2 border-foreground pb-1 text-sm font-bold transition-colors hover:text-primary focus-visible:outline-4 focus-visible:outline-offset-4">もっと詳しいFAQを見る</a>
        </div>
      </div>
    </section>
  );
}
