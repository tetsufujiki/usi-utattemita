import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Hero } from "@/components/sections/hero";
import { WhatYouCanMake } from "@/components/sections/what-you-can-make";
import { SessionSample } from "@/components/sections/session-sample";
import { FirstSession } from "@/components/sections/first-session";
import { Included } from "@/components/sections/included";
import { AboutStudio } from "@/components/sections/about-studio";
import { Faq } from "@/components/sections/faq";
import { FinalCta } from "@/components/sections/final-cta";

const siteUrl = "https://utattemita.united-studio.com/";
const siteName = "Utattemita by UNITED STUDIO INC";
const pageName = "歌ってみた録音スタジオ 東京・板橋｜Utattemita by UNITED STUDIO";
const description = "東京・板橋の歌ってみた録音スタジオ。エンジニア付きで、ボーカル録音からミックス・マスタリング、動画収録まで一緒に進めます。通常は2時間のセッションで、録音からミックス・マスタリングまで完成します。料金と空き状況は予約ページで確認できます。好きな曲と伴奏音源があればご相談いただけます。";
const organizationId = "https://united-studio.com/#organization";
const studioId = "https://rec.united-studio.com/#localbusiness";
const websiteId = `${siteUrl}#website`;
const webpageId = `${siteUrl}#webpage`;
const serviceId = `${siteUrl}#service`;

const structuredData = [
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": websiteId,
    name: siteName,
    url: siteUrl,
    description,
    publisher: { "@id": organizationId },
  },
  {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": webpageId,
    name: pageName,
    url: siteUrl,
    description,
    isPartOf: { "@id": websiteId },
    mainEntity: { "@id": serviceId },
  },
  {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": serviceId,
    name: "歌ってみた録音・うたみた制作",
    serviceType: "Vocal recording, mixing, mastering and video recording for cover songs",
    url: siteUrl,
    provider: { "@id": studioId },
    areaServed: {
      "@type": "Place",
      name: "Tokyo, Japan",
    },
  },
];

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
      />
      <SiteHeader />
      <main className="flex-1">
        <Hero />
        <WhatYouCanMake />
        <SessionSample />
        <FirstSession />
        <Included />
        <AboutStudio />
        <Faq />
        <FinalCta />
      </main>
      <SiteFooter />
    </>
  );
}
