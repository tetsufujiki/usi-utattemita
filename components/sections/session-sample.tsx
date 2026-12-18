const timeline = [
  { time: "14:00", title: "IN", note: "スタジオに着いたら、曲と声を一緒に確認します。" },
  { time: "14:10", title: "FIRST REC", note: "まずは1曲通して歌います。その間にエンジニアが曲の流れを確認します。" },
  { time: "14:15", title: "REC & SELECT", note: "何度か歌って、よかったところを一緒に選びます。" },
  { time: "14:50", title: "MIX", note: "歌声を整え、伴奏とバランスよく合わせます。" },
  { time: "15:30", title: "VIDEO?", note: "希望があれば、投稿用の動画も撮れます。" },
  { time: "15:55", title: "DONE", note: <>完成した音源や動画は<a href="https://reserve.united-studio.com/account/files" className="font-semibold underline underline-offset-4">マイページ</a>で受け取れます。スマホやパソコンに保存しましょう。</> },
];

export function SessionSample() {
  return (
    <section id="session" aria-labelledby="session-heading" className="overflow-hidden border-b-2 border-foreground bg-foreground text-background">
      <div className="mx-auto w-full max-w-7xl px-4 py-20 md:px-8 md:py-28">
        <p className="font-mono text-xs font-bold uppercase tracking-widest text-secondary">02 / Session sample</p>
        <div className="mt-3">
          <h2 id="session-heading" className="font-heading text-5xl font-black leading-none tracking-tight text-balance md:text-7xl"><span className="block whitespace-nowrap md:inline">2時間、</span><span className="block whitespace-nowrap md:inline">こんな感じ。</span></h2>
        </div>
        <ol className="mt-14 grid gap-4 md:grid-cols-3">
          {timeline.map((step, index) => (
            <li key={step.title} className="group border-2 border-background bg-foreground p-5 transition-colors hover:bg-background hover:text-foreground">
              <div className="flex items-center justify-between gap-4"><time className="font-mono text-2xl font-black text-primary group-hover:text-primary">{step.time}</time><span className="text-xs font-bold">0{index + 1}</span></div>
              <h3 className="mt-8 font-heading text-3xl font-black">{step.title}</h3>
              <p className="mt-2 whitespace-pre-line text-sm font-medium leading-relaxed opacity-70">{step.note}</p>
            </li>
          ))}
        </ol>
        <p className="mt-8 -rotate-1 bg-secondary px-4 py-3 text-center font-heading text-xl font-black text-secondary-foreground md:text-3xl">もう少し歌いたい、動画も撮りたい。どちらも当日相談できます。</p>
      </div>
    </section>
  );
}
