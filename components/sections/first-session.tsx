import { TrackHeading } from "./track-heading";
import { X } from "lucide-react";

const noNeed = [
  "機材の操作",
  "録った声の編集",
  "ミックスの経験",
  "完璧な歌",
  "全部ひとりで決めること",
];

function NoMixer() {
  return (
    <svg aria-hidden="true" className="pointer-events-none absolute -right-[7px] top-[max(-10cqi,-2.25rem)] size-[min(28cqi,7.75rem)]" viewBox="0 0 120 120">
      <circle cx="60" cy="60" r="59" fill="#fff" />
      <g stroke="#111118" strokeWidth="3">
        <circle cx="60" cy="60" r="54" fill="#ff3d8d" />
        <circle cx="60" cy="60" r="43" fill="#fff" />
        <g transform="rotate(9 60 60)">
          <rect x="32" y="33" width="56" height="57" rx="4" fill="#111118" />
          <rect x="32" y="30" width="56" height="56" rx="4" fill="#fff" />
          <path d="M43 49v30m17-30v30m17-30v30" strokeWidth="4" />
          <path d="M37 52h12v8H37zM54 63h12v8H54zM71 69h12v8H71z" fill="#20e2ef" />
          <g fill="#111118">
            <circle cx="43" cy="40" r="3" />
            <circle cx="60" cy="40" r="3" />
            <circle cx="77" cy="40" r="3" />
          </g>
        </g>
        <path d="m26 91 68-62" strokeWidth="14" />
        <path d="m25 92 70-64" stroke="#ff3d8d" strokeWidth="8" />
      </g>
    </svg>
  );
}

export function FirstSession() {
  return (
    <section id="first-session" aria-labelledby="first-heading" className="overflow-clip bg-primary px-4 py-16 md:px-8 md:py-24">
      <div className="mx-auto grid w-full max-w-7xl gap-9 lg:gap-12 lg:grid-cols-[1.2fr_.8fr] lg:items-center">
        <TrackHeading
          id="first-heading"
          variant="sing"
          number="03"
          title={<>You only <strong className="block">sing</strong></>}
          subtitle={<>あなたは歌う。<br />あとは一緒に仕上げる。</>}
        />
        <div className="@container relative pop-shadow-sm rotate-1 border border-foreground bg-background p-5 sm:p-6 md:p-9">
          <NoMixer />
          <h3 className="relative isolate w-fit font-heading text-[min(13.6cqi,4rem)] leading-none font-black tracking-[-0.065em] after:absolute after:inset-x-[-2%] after:bottom-0 after:-z-10 after:h-[35%] after:-rotate-2 after:bg-surprise">
            DON&apos;T NEED
          </h3>
          <ul className="mt-5 grid gap-3">
            {noNeed.map((item) => (
              <li key={item} className="flex items-center gap-3 text-[clamp(1rem,5.25cqi,1.175rem)] font-extrabold">
                <span className="flex size-[1.6em] shrink-0 items-center justify-center bg-surprise">
                  <X className="size-[1.25em]" strokeWidth={3} aria-hidden="true" />
                </span>
                {item}
              </li>
            ))}
          </ul>
          <div className="mt-7 border-t-2 border-foreground pt-5">
            <h3 className="font-heading text-[min(7cqi,1.6rem)] leading-none font-black tracking-[-0.05em]">BRING ONLY</h3>
            <p className="mt-3 text-sm font-bold">必要なのはこれだけ</p>
            <p className="mt-1 w-fit bg-linear-to-b from-transparent from-60% to-secondary to-60% font-heading text-[clamp(1rem,6.65cqi,1.625rem)] font-black tracking-tight">歌いたい曲 ＋ 伴奏音源</p>
            <p className="mt-2 text-sm font-medium text-muted-foreground">歌い方や仕上がりは、当日一緒に決めましょう。</p>
          </div>
        </div>
      </div>
    </section>
  );
}
