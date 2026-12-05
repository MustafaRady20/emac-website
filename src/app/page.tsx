import Link from "next/link";
import ArrowButton from "@/components/ArrowButton";
import CaravanCard from "@/components/CaravanCard";
import Collage from "@/components/Collage";
import StatsBand from "@/components/StatsBand";
import { getCaravan, getCaravans, getStats, mediaUrl, type PublicMedia } from "@/lib/api";
import { ABOUT_PARAGRAPHS, ABOUT_TABS, ORG, WHY_US } from "@/lib/content";

export const revalidate = 60; // seconds; keep equal to REVALIDATE in lib/api.ts

/** The latest published caravan's first video (or photo) for the hero frame. */
function HeroMedia({ media }: { media: PublicMedia | null }) {
  const src = media?.kind === "image" || media?.kind === "video" ? mediaUrl(media.src) : null;
  return (
    <div className="relative">
      <div className="plus-field-dark pointer-events-none absolute -top-8 -left-8 size-40" aria-hidden="true" />
      <div className="relative overflow-hidden rounded-[2rem] bg-white p-3 shadow-[0_30px_80px_-40px_rgba(20,51,33,0.6)]">
        <div className="flex items-center justify-between px-2 pb-3 pt-1">
          <a href={ORG.facebook} target="_blank" rel="noopener noreferrer" className="text-xs font-bold text-brand-700 underline-offset-4 hover:underline" dir="ltr">
            {ORG.facebookLabel}
          </a>
          <span className="flex gap-1.5" aria-hidden="true">
            <span className="size-2.5 rounded-full bg-red-400" /><span className="size-2.5 rounded-full bg-gold-400" /><span className="size-2.5 rounded-full bg-brand-600" />
          </span>
        </div>
        <div className="aspect-[4/3] overflow-hidden rounded-[1.5rem] bg-brand-800">
          {media?.kind === "video" && src ? (
            <video src={src} controls preload="metadata" playsInline className="size-full object-cover" />
          ) : media?.kind === "embed" ? (
            <iframe src={media.embedUrl} title={media.caption || "فيديو"} className="size-full" allowFullScreen loading="lazy"
              allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" />
          ) : src ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={src} alt={media?.caption || "من قوافل الجمعية"} className="size-full object-cover" />
          ) : (
            <div className="plus-field grid size-full place-items-center p-8 text-center">
              <p className="text-2xl font-extrabold leading-relaxed text-white">{ORG.tagline}</p>
            </div>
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
  const collage = [
    ...media.filter((m) => m.kind === "image" && m !== heroMedia).map((m) => m.src!),
    ...caravans.slice(1).map((c) => c.cover).filter((c): c is string => !!c && !/^https?:/.test(c)),
  ].slice(0, 3);

  return (
    <>
      {/* Hero */}
      <section className="mx-auto grid max-w-6xl items-center gap-12 px-6 pb-16 pt-14 lg:grid-cols-2">
        <div className="animate-rise">
          <h1 className="text-4xl font-extrabold leading-[1.35] text-gold-500 md:text-5xl">{ORG.name}</h1>
          <p className="mt-6 text-sm font-bold text-brand-800">{ORG.registration}</p>
          {ABOUT_PARAGRAPHS.map((p) => <p key={p} className="mt-3 leading-8 text-ink/80">{p}</p>)}
          <div className="mt-8 flex flex-wrap gap-3">
            <ArrowButton href="/volunteer">تطوّع معنا</ArrowButton>
            <ArrowButton href="/caravans" variant="outline">شاهد قوافلنا</ArrowButton>
          </div>
        </div>
        <HeroMedia media={heroMedia} />
      </section>

      {/* Numbers */}
      {stats && (
        <section className="mx-auto max-w-6xl px-6 pb-16" aria-label="أرقامنا">
          <StatsBand stats={stats} />
        </section>
      )}

      {/* Green identity section */}
      <section className="relative overflow-hidden bg-brand-900 py-20 text-white">
        <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-6 lg:grid-cols-2">
          <div>
            <p className="text-xl font-extrabold text-gold-400">{ORG.tagline}</p>
            <h2 className="mt-3 text-3xl font-extrabold leading-snug md:text-4xl">{ORG.name}</h2>
            {ABOUT_TABS[0].body.map((p) => <p key={p} className="mt-5 leading-8 text-white/85">{p}</p>)}
            <p className="mt-5 border-s-4 border-gold-400 ps-4 leading-8 text-white">{WHY_US.body}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ArrowButton href="/volunteer">تطوّع معنا</ArrowButton>
              <ArrowButton href={ORG.facebook} external variant="outline-light">تواصل معنا</ArrowButton>
            </div>
          </div>
          <Collage images={collage} />
        </div>
      </section>

      {/* Latest caravans */}
      <section className="mx-auto max-w-6xl px-6 py-20">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-lg font-extrabold text-gold-500">من الميدان</p>
            <h2 className="mt-2 text-3xl font-extrabold text-brand-900 md:text-4xl">أحدث قوافلنا</h2>
          </div>
          {caravans.length > 0 && <ArrowButton href="/caravans" variant="outline">كل القوافل</ArrowButton>}
        </div>
        {caravans.length ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {caravans.slice(0, 3).map((c) => <CaravanCard key={c._id} c={c} />)}
          </div>
        ) : (
          <p className="rounded-3xl bg-white p-10 text-center text-muted">قريباً ننشر هنا صور وفيديوهات قوافلنا.</p>
        )}
      </section>

      {/* Volunteer call to action */}
      <section className="mx-auto max-w-6xl px-6 pb-20">
        <div className="relative overflow-hidden rounded-[2rem] bg-gold-500 px-8 py-12 text-white md:px-14">
          <div className="plus-field pointer-events-none absolute inset-y-0 left-0 w-1/2 opacity-50" aria-hidden="true" />
          <div className="relative max-w-xl">
            <h2 className="text-3xl font-extrabold leading-snug">كن جزءاً من الأثر</h2>
            <p className="mt-4 leading-8 text-white/90">
              ساعة من وقتك قد تصنع فرقاً في حياة أسرة. انضم لفريق متطوعي الجمعية في القوافل والتوزيع والإعمار والتوثيق.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <ArrowButton href="/volunteer" variant="green">سجّل كمتطوع</ArrowButton>
              <Link href="/about" className="inline-flex items-center rounded-2xl px-4 text-sm font-bold underline-offset-4 hover:underline">تعرّف علينا أكثر</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
