import ArrowButton from "@/components/ArrowButton";
import Collage from "@/components/Collage";
import HarvestCarousel, { type HarvestItem } from "@/components/HarvestCarousel";
import Reveal from "@/components/Reveal";
import Services from "@/components/Services";
import StatsBand from "@/components/StatsBand";
import StoriesSlider, { type Story } from "@/components/StoriesSlider";
import { getCaravan, getCaravans, getStats, mediaUrl, type PublicMedia } from "@/lib/api";
import { ABOUT_PARAGRAPHS, FALLBACK_HARVEST, FALLBACK_STORIES, HOME, ORG } from "@/lib/content";
import { period } from "@/lib/format";

export const revalidate = 60; // seconds; keep equal to REVALIDATE in lib/api.ts

/** Small "+" grid in grey with a few gold/black ones, drawn around the hero frame in the design. */
function Pluses({ className, cols = 6, rows = 6 }: { className: string; cols?: number; rows?: number }) {
  const accent = (k: number) => (k % 11 === 4 ? "text-gold-500" : k % 13 === 7 ? "text-ink" : "text-black/15");
  return (
    <div className={`pointer-events-none absolute grid gap-x-4 gap-y-2 text-lg leading-none ${className}`}
      style={{ gridTemplateColumns: `repeat(${cols}, 1fr)` }} aria-hidden="true">
      {Array.from({ length: cols * rows }, (_, k) => <span key={k} className={accent(k)}>+</span>)}
    </div>
  );
}

/** The browser-like frame with the Facebook address and the big play button. */
function HeroFrame({ media }: { media: PublicMedia | null }) {
  const src = media?.kind === "image" || media?.kind === "video" ? mediaUrl(media.src) : null;
  return (
    <div className="relative">
      <Pluses className="-top-28 -right-14 max-lg:hidden" rows={6} cols={6} />
      <Pluses className="-bottom-12 -right-14 max-lg:hidden" rows={6} cols={6} />
      <div className="relative">
        <div className="flex items-center justify-between pb-3 text-sm" dir="ltr">
          <span className="flex gap-1.5" aria-hidden="true">
            <span className="size-2 rounded-full bg-red-600" /><span className="size-2 rounded-full bg-gold-500" /><span className="size-2 rounded-full bg-ink" />
          </span>
          <a href={ORG.facebook} target="_blank" rel="noopener noreferrer" className="text-base text-green-700 underline underline-offset-2">{ORG.facebookLabel}</a>
          <svg viewBox="0 0 20 20" className="size-5 text-ink" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M8 5l5 5-5 5" strokeLinecap="round" strokeLinejoin="round" /></svg>
        </div>
        <div className="aspect-[600/399] overflow-hidden rounded-[20px] bg-brand-800 shadow-[0_6px_20px_-8px_rgba(0,0,0,0.3)]">
          {media?.kind === "video" && src ? (
            <video src={src} controls preload="metadata" playsInline className="size-full object-cover" />
          ) : media?.kind === "embed" ? (
            <iframe src={media.embedUrl} title={media.caption || "فيديو"} className="size-full" allowFullScreen loading="lazy"
              allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" />
          ) : (
            <a href={ORG.facebook} target="_blank" rel="noopener noreferrer" className="group relative block size-full" aria-label="شاهد فيديوهاتنا على فيسبوك">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={src ?? "/design/hero-video.jpg"} alt={media?.caption || "من قوافل الجمعية"} className="size-full object-cover" />
              <span className="absolute top-1/2 left-1/2 grid size-36 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-black/35 text-white/90 transition group-hover:bg-black/50">
                <svg viewBox="0 0 24 24" className="ms-3 size-20" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" aria-hidden="true"><path d="M7 4.5v15l12-7.5-12-7.5Z" /></svg>
              </span>
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

export default async function HomePage() {
  const [stats, list] = await Promise.all([getStats(), getCaravans(1, 6)]);
  const caravans = list?.data ?? [];
  const latest = caravans[0] ? await getCaravan(caravans[0]._id) : null;

  const media = latest?.media ?? [];
  const heroMedia = media.find((m) => m.kind !== "image") ?? media.find((m) => m.kind === "image") ?? null;
  const localCover = (c: string | null) => (c && !/^https?:/.test(c) ? c : null);
  const collage = [
    ...media.filter((m) => m.kind === "image" && m !== heroMedia).map((m) => m.src!),
    ...caravans.slice(1).map((c) => localCover(c.cover)).filter((c): c is string => !!c),
  ].slice(0, 3);

  const withCover = caravans.filter((c) => c.cover);
  const stories: Story[] = withCover.length
    ? withCover.slice(0, 5).map((c) => ({
        title: c.title,
        body: c.description || `قافلة ${period(c)}${c.familyCount ? ` وصلت إلى ${c.familyCount.toLocaleString("ar-EG")} أسرة` : ""}.`,
        image: mediaUrl(c.cover)!,
        href: `/caravans/${c._id}`,
      }))
    : FALLBACK_STORIES;
  const harvest: HarvestItem[] = withCover.length >= 3
    ? withCover.map((c) => ({ title: c.title, image: mediaUrl(c.cover)!, href: `/caravans/${c._id}` }))
    : FALLBACK_HARVEST;

  return (
    <>
      {/* Hero */}
      <section className="mx-auto grid max-w-[80rem] items-center gap-14 px-6 pt-14 pb-16 lg:grid-cols-[1fr_1fr] lg:gap-20">
        <div className="animate-rise lg:order-last">
          <h1 className="text-5xl font-bold leading-[1.35] text-gold-500 md:text-6xl">{ORG.name}</h1>
          <div className="mt-8 space-y-2 text-xl leading-10 text-ink/80">
            <p>{ORG.registration}</p>
            {ABOUT_PARAGRAPHS.map((p) => <p key={p}>{p}</p>)}
          </div>
          <div className="mt-10"><StatsBand stats={stats} /></div>
          <div className="mt-8 flex flex-wrap gap-5">
            <ArrowButton href="/volunteer">تطوّع معنا</ArrowButton>
            <ArrowButton href="/caravans" variant="outline">شاهد قوافلنا</ArrowButton>
          </div>
        </div>
        <HeroFrame media={heroMedia} />
      </section>

      {/* Green identity section */}
      <section className="bg-brand-glow py-24 text-white">
        <div className="mx-auto grid max-w-[80rem] items-center gap-14 px-6 lg:grid-cols-[1.35fr_1fr]">
          <Reveal>
            <p className="text-4xl font-bold text-gold-500">{ORG.tagline}</p>
            <h2 className="mt-4 text-5xl font-bold leading-[1.45]">{HOME.servicesTitle}</h2>
            <p className="mt-4 max-w-2xl text-xl leading-10 text-white/80">{HOME.servicesBody}</p>
            <div className="mt-10"><Services /></div>
            <div className="mt-10 flex flex-wrap gap-4">
              <ArrowButton href="/volunteer">تطوّع معنا</ArrowButton>
              <ArrowButton href={ORG.facebook} external variant="outline-light">تواصل معنا</ArrowButton>
            </div>
          </Reveal>
          <Reveal delay={150} className="max-lg:hidden"><Collage images={collage} /></Reveal>
        </div>
      </section>

      {/* Stories */}
      <section className="mx-auto max-w-[80rem] px-6 py-20">
        <Reveal>
          <h2 className="text-center text-6xl font-bold text-gold-500">{HOME.storiesTitle}</h2>
          <blockquote className="relative mx-auto mt-14 max-w-5xl text-center text-[1.75rem] leading-[2.1] text-brand-900">
            <span className="absolute -top-10 right-0 text-8xl leading-none text-gold-500/25 max-md:hidden" aria-hidden="true">”</span>
            {HOME.storiesQuote}
          </blockquote>
        </Reveal>
        <Reveal className="mt-16"><StoriesSlider stories={stories} /></Reveal>
      </section>

      {/* Harvest */}
      <section className="bg-brand-glow py-20 text-white">
        <div className="mx-auto grid max-w-[80rem] items-center gap-12 px-6 lg:grid-cols-[2fr_1fr]">
          <Reveal className="lg:order-last">
            <h2 className="text-5xl font-bold">{HOME.harvestTitle}</h2>
            <p className="mt-8 text-xl leading-10 text-white/90">{HOME.harvestBody}</p>
            <div className="mt-8"><ArrowButton href="/caravans">شاهد قوافلنا</ArrowButton></div>
          </Reveal>
          <Reveal delay={120}><HarvestCarousel items={harvest} /></Reveal>
        </div>
      </section>
    </>
  );
}
