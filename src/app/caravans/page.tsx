import type { Metadata } from "next";
import Link from "next/link";
import ArrowButton from "@/components/ArrowButton";
import CaravanCard from "@/components/CaravanCard";
import PageHero from "@/components/PageHero";
import Reveal from "@/components/Reveal";
import SectionTitle from "@/components/SectionTitle";
import { getCaravans } from "@/lib/api";
import { CARAVANS_INTRO } from "@/lib/content";

export const revalidate = 60; // seconds; keep equal to REVALIDATE in lib/api.ts
export const metadata: Metadata = {
  title: "قوافلنا",
  description: "صور وفيديوهات القوافل الخيرية لجمعية هدى المصطفى للأعمال الخيرية.",
};

const PER_PAGE = 12;

/** The gold outlined round arrows beside the section title (used here as previous / next page). */
function PageArrow({ page, dir, disabled }: { page: number; dir: "prev" | "next"; disabled: boolean }) {
  const cls = "grid size-12 place-items-center rounded-full border-2 border-gold-500 text-gold-500 transition";
  const icon = (
    <svg viewBox="0 0 20 20" className="size-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d={dir === "prev" ? "M4 10h12M11 5l5 5-5 5" : "M16 10H4M9 5l-5 5 5 5"} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
  const label = dir === "prev" ? "الصفحة السابقة" : "الصفحة التالية";
  if (disabled) return <span className={`${cls} opacity-30`} aria-hidden="true">{icon}</span>;
  return <Link href={page === 1 ? "/caravans" : `/caravans?page=${page}`} aria-label={label} className={`${cls} hover:bg-gold-500 hover:text-white`}>{icon}</Link>;
}

export default async function CaravansPage({ searchParams }: { searchParams: Promise<{ page?: string }> }) {
  const { page: raw } = await searchParams;
  const page = Math.max(1, Math.min(1000, parseInt(raw || "1", 10) || 1));
  const list = await getCaravans(page, PER_PAGE);
  const caravans = list?.data ?? [];
  const totalPages = list?.meta.totalPages ?? 1;

  return (
    <>
      <PageHero title={CARAVANS_INTRO.title} image="/design/caravans-village-road.jpg" position="center 60%"
        action={<ArrowButton href="/volunteer" arrow={false}>تطوّع معنا</ArrowButton>}>
        <p>{CARAVANS_INTRO.body}</p>
      </PageHero>

      <section className="mx-auto max-w-[85rem] px-6 py-16">
        <div className="relative flex min-h-14 items-center justify-center">
          <SectionTitle>قوافلنا</SectionTitle>
          {totalPages > 1 && (
            <div className="absolute left-0 flex gap-6">
              <PageArrow dir="prev" page={page - 1} disabled={page <= 1} />
              <PageArrow dir="next" page={page + 1} disabled={page >= totalPages} />
            </div>
          )}
        </div>

        <div className="mt-12">
          {list === null ? (
            <p className="rounded-[20px] border border-black/10 p-10 text-center text-xl text-muted">تعذر تحميل القوافل الآن، حاول مرة أخرى بعد قليل.</p>
          ) : caravans.length === 0 ? (
            <p className="rounded-[20px] border border-black/10 p-10 text-center text-xl text-muted">قريباً ننشر هنا صور وفيديوهات قوافلنا.</p>
          ) : (
            <div className="grid justify-center gap-8 sm:grid-cols-[repeat(auto-fit,minmax(20rem,26rem))]">
              {caravans.map((c, i) => <Reveal key={c._id} delay={(i % 3) * 90}><CaravanCard c={c} /></Reveal>)}
            </div>
          )}
        </div>

        {totalPages > 1 && (
          <p className="mt-10 text-center text-lg text-muted">
            صفحة {page.toLocaleString("ar-EG")} من {totalPages.toLocaleString("ar-EG")}
          </p>
        )}
      </section>
    </>
  );
}
