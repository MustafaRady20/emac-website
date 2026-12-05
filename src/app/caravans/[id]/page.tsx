import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ArrowButton from "@/components/ArrowButton";
import MediaGallery from "@/components/MediaGallery";
import PageHero from "@/components/PageHero";
import { getCaravan, mediaUrl } from "@/lib/api";
import { fmtNum, period, place } from "@/lib/format";

export const revalidate = 60; // seconds; keep equal to REVALIDATE in lib/api.ts

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = await getCaravan((await params).id);
  if (!c) return { title: "القافلة غير موجودة" };
  const cover = mediaUrl(c.cover);
  return {
    title: c.title,
    description: c.description || `${c.title} — ${period(c)}`,
    openGraph: cover ? { images: [cover] } : undefined,
  };
}

export default async function CaravanPage({ params }: Props) {
  const c = await getCaravan((await params).id);
  if (!c) notFound();

  const chips = [
    period(c),
    place(c),
    c.familyCount ? `${fmtNum(c.familyCount)} أسرة مستفيدة` : "",
  ].filter(Boolean);

  return (
    <>
      <PageHero eyebrow="قافلة خيرية" title={c.title}>
        <div className="flex flex-wrap gap-2">
          {chips.map((x) => <span key={x} className="rounded-full bg-white/10 px-4 py-1.5 text-sm font-bold text-white">{x}</span>)}
        </div>
        {c.description && <p className="mt-5 whitespace-pre-line">{c.description}</p>}
      </PageHero>

      <section className="mx-auto max-w-6xl px-6 py-16">
        {c.media.length ? <MediaGallery media={c.media} /> : (
          <p className="rounded-3xl bg-white p-10 text-center text-muted">لم تُنشر صور لهذه القافلة بعد.</p>
        )}
        <div className="mt-16 flex flex-wrap justify-center gap-3">
          <ArrowButton href="/caravans" variant="outline">كل القوافل</ArrowButton>
          <ArrowButton href="/volunteer">شارك في القافلة القادمة</ArrowButton>
        </div>
      </section>
    </>
  );
}
