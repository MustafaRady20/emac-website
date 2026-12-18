import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ArrowButton from "@/components/ArrowButton";
import CaravanShowcase from "@/components/CaravanShowcase";
import MediaGallery from "@/components/MediaGallery";
import PageHero from "@/components/PageHero";
import PhotoSlider from "@/components/PhotoSlider";
import { getCaravan, mediaUrl } from "@/lib/api";
import { JOIN_US } from "@/lib/content";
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

  const images = c.media.filter((m) => m.kind === "image" && m.src);
  const photos = images.map((m) => mediaUrl(m.src)!);
  const videos = c.media.filter((m) => m.kind !== "image");
  const facts = [
    { label: "الموعد", value: period(c) },
    { label: "المكان", value: place(c) },
    { label: "الأسر المستفيدة", value: c.familyCount ? fmtNum(c.familyCount) : "" },
  ].filter((f) => f.value);

  return (
    <>
      <section className="mx-auto max-w-[85rem] px-6 pt-10 pb-12">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <p className="section-title !px-3 !text-[2rem]">{c.title}</p>
          <nav aria-label="مسار الصفحة" className="flex items-center gap-2 text-base">
            <Link href="/" className="text-ink/70 hover:text-ink">الرئيسية</Link>
            <svg viewBox="0 0 20 20" className="size-4 text-ink/50" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M12 5l-5 5 5 5" strokeLinecap="round" strokeLinejoin="round" /></svg>
            <Link href="/caravans" className="text-gold-500 hover:text-gold-600">القوافل</Link>
          </nav>
        </div>

        <div className="mt-10 grid items-start gap-12 lg:grid-cols-[1fr_1.6fr]">
          <CaravanShowcase images={photos} title={c.title} />
          <div className="lg:pt-2">
            <h1 className="text-4xl font-bold leading-snug text-brand-900">{c.title}</h1>
            {c.description && <p className="mt-6 whitespace-pre-line text-2xl leading-[2] text-ink/70">{c.description}</p>}
            <dl className="mt-8 grid gap-4 sm:grid-cols-3">
              {facts.map((f) => (
                <div key={f.label} className="rounded-[20px] border border-black/10 px-5 py-4">
                  <dt className="text-base text-muted">{f.label}</dt>
                  <dd className="mt-1 text-xl font-bold text-brand-900">{f.value}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-8"><ArrowButton href="/volunteer" variant="green">شارك في القافلة القادمة</ArrowButton></div>
          </div>
        </div>
      </section>

      <PageHero title={JOIN_US.title} image="/design/join-palm-path.jpg" position="center 78%" className="mt-0"
        action={<ArrowButton href="/volunteer" arrow={false}>تقدّم كمتطوّع</ArrowButton>}>
        <p>{JOIN_US.body}</p>
      </PageHero>

      {photos.length > 0 && (
        <PhotoSlider title={c.title} slides={images.map((m) => ({ image: mediaUrl(m.src)!, caption: m.caption }))}>
          <ArrowButton href="/volunteer" size="sm">تطوّع معنا</ArrowButton>
        </PhotoSlider>
      )}

      {(videos.length > 0 || images.length > 4) && (
        <section className="mx-auto max-w-[80rem] px-6 py-16">
          <div className="mb-10 text-center"><h2 className="section-title">كل الصور والفيديوهات</h2></div>
          <MediaGallery media={c.media} />
        </section>
      )}
    </>
  );
}
