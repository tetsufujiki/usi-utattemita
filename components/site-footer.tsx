const links = [
  { href: "https://rec.united-studio.com", label: "REC", note: "料金・対応範囲" },
  { href: "https://studio.united-studio.com", label: "STUDIO", note: "設備・スタジオ" },
  { href: "https://reserve.united-studio.com/cancellation-policy", label: "POLICY", note: "変更・キャンセル" },
  { href: "https://reserve.united-studio.com", label: "RESERVE", note: "空き状況・予約" },
  { href: "https://united-studio.com", label: "UNITED STUDIO", note: "公式サイト" },
];

export function SiteFooter() {
  return (
    <footer className="border-t-2 border-foreground bg-foreground text-background">
      <div className="mx-auto w-full max-w-7xl px-4 pt-10 pb-8 md:px-8 md:pt-12">
        <div className="grid items-center gap-8 md:grid-cols-[1.55fr_1fr] lg:gap-16">
          <div className="@container">
            <p className="font-heading text-[17cqi] leading-none font-black tracking-[-0.075em]">UTATTEMITA</p>
            <p className="mt-2 font-mono text-xs font-bold tracking-wide text-background/80 md:mt-3 md:text-sm">by UNITED STUDIO INC</p>
          </div>
          <nav aria-label="関連サイト">
            <ul>
              {links.map((link) => (
                <li key={link.href}>
                  <a href={link.href} target="_blank" rel="noopener noreferrer" className="flex min-h-11 items-center gap-3 hover:text-surprise focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-background md:min-h-9">
                    <span className="font-heading text-sm font-black">{link.label}</span>
                    <span className="grow border-b border-dotted border-background/40" />
                    <span className="text-xs font-medium text-background/75">{link.note}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="mt-10 flex flex-col gap-3 border-t border-background/25 pt-6 text-xs text-background/70 underline-offset-4 [&_a:hover]:underline sm:flex-row sm:items-center sm:justify-between"><a href="https://united-studio.com" target="_blank" rel="noopener noreferrer" className="focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-background">&copy; {new Date().getFullYear()} United Studio Inc.</a><div className="flex gap-4"><a href="https://reserve.united-studio.com/privacy" className="focus-visible:outline-4 focus-visible:outline-offset-4">プライバシー</a><a href="https://reserve.united-studio.com/terms" className="focus-visible:outline-4 focus-visible:outline-offset-4">利用規約</a></div></div>
      </div>
    </footer>
  );
}
