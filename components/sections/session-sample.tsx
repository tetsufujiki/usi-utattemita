import { TrackHeading } from "./track-heading";
import styles from "./session-sample.module.css";

const timeline = [
  { time: "14:00", title: "IN", note: "スタジオに着いたら、曲と声を一緒に確認します。" },
  { time: "14:10", title: "FIRST REC", note: "まずは1曲通して歌います。その間にエンジニアが曲の流れを確認します。" },
  { time: "14:15", title: "REC & SELECT", note: "何度か歌って、よかったところを一緒に選びます。" },
  { time: "14:50", title: "MIX", note: "歌声を整え、伴奏とバランスよく合わせます。" },
  { time: "15:30", title: "VIDEO?", note: "希望があれば、投稿用の動画も撮れます。" },
  { time: "15:55", title: "DONE", note: <>完成した音源や動画は<a href="https://reserve.united-studio.com/account/files" className="inline-block font-semibold underline underline-offset-4">マイページ</a>で受け取れます。スマホやパソコンに保存しましょう。</> },
];

export function SessionSample() {
  return (
    <section id="session" aria-labelledby="session-heading" className="overflow-clip bg-foreground text-background">
      <div className="mx-auto w-full max-w-7xl px-4 py-16 md:px-8 md:py-24">
        <TrackHeading
          id="session-heading"
          variant="session"
          number="02"
          title="Timetable"
          subtitle="2時間、こんな感じ。"
        />
        <div className={`${styles.timeline} mt-9 md:mt-12`}>
          <div className={styles.ruler} aria-hidden="true">
            <span className={styles.playhead} />
          </div>
          <ol>
            {timeline.map((step, index) => (
              <li key={step.time} className={styles.cue}>
                <time dateTime={step.time}>{step.time}</time>
                <span className="font-mono text-xs font-bold tracking-widest">0{index + 1}</span>
                <h3>{step.title}</h3>
                <p className="text-sm font-medium leading-relaxed text-background/80 lg:text-base">{step.note}</p>
              </li>
            ))}
          </ol>
        </div>
        <p className="mt-6 -rotate-1 md:mt-10 bg-secondary px-2 py-3 text-center font-heading text-[min(4.95vw,1.25rem)] font-black text-secondary-foreground md:text-[min(3.1vw,1.875rem)]">
          <span className="inline-block">もう少し歌いたい、動画も撮りたい。</span>
          <span className="inline-block">どちらも当日相談できます。</span>
        </p>
      </div>
    </section>
  );
}
