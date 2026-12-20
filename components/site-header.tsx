"use client";

import { useState } from "react";
import Link from "next/link";
import { CalendarDays, Menu, X } from "lucide-react";

const navItems = [{ href: "#feeling", label: "体験" }, { href: "#session", label: "2時間の流れ" }, { href: "#included", label: "料金" }, { href: "#faq", label: "FAQ" }];
const RESERVE_URL = "https://reserve.united-studio.com";

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b-2 border-foreground bg-background">
      <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-4 md:px-8">
        <Link
          href="/"
          className="flex items-baseline gap-2 focus-visible:outline-4 focus-visible:outline-offset-4"
          onNavigate={(event) => {
            setOpen(false);
            if (window.location.pathname !== "/") return;

            event.preventDefault();
            window.scrollTo({ top: 0, behavior: "instant" });
          }}
        >
          <span className="font-heading text-[1.625rem] leading-none font-black tracking-[-0.07em] lg:text-3xl">UTATTEMITA</span><span className="hidden font-mono text-[10px] font-bold sm:inline">by UNITED STUDIO INC</span>
        </Link>
        <nav aria-label="メイン" className="hidden items-center gap-5 md:flex lg:gap-7">
          {navItems.map((item) => <a key={item.href} href={item.href} className="py-3 text-sm font-bold decoration-2 underline-offset-4 hover:underline focus-visible:outline-4 focus-visible:outline-offset-4">{item.label}</a>)}
          <a href={RESERVE_URL} target="_blank" rel="noopener noreferrer" className="press-key bg-surprise px-4 py-2 text-sm font-black [--depth:3px]">
            <CalendarDays className="size-4" strokeWidth={2.5} aria-hidden="true" />
            料金・空き状況
          </a>
        </nav>
        <button type="button" className="press-key size-11 bg-surprise [--depth:3px] md:hidden" aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen((value) => !value)}>
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
          <span className="sr-only">{open ? "メニューを閉じる" : "メニューを開く"}</span>
        </button>
      </div>
      {open && (
        <nav id="mobile-nav" aria-label="モバイルメニュー" className="border-t-2 border-foreground bg-background px-4 pb-6 md:hidden">
          <ul>
            {navItems.map((item) => (
              <li key={item.href} className="border-b border-foreground/20">
                <a href={item.href} onClick={() => setOpen(false)} className="block py-3 font-heading font-black focus-visible:outline-4">{item.label}</a>
              </li>
            ))}
            <li>
              <a href={RESERVE_URL} target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)} className="press-key mt-5 bg-surprise px-4 py-3 font-heading font-black">
                <CalendarDays className="size-5" strokeWidth={2.5} aria-hidden="true" />
                料金・空き状況
              </a>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
