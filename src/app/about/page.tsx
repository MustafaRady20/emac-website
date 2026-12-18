import type { Metadata } from "next";
import AboutTabs from "@/components/AboutTabs";
import ArrowButton from "@/components/ArrowButton";
import Collage from "@/components/Collage";
import PageHero from "@/components/PageHero";
import StatsBand from "@/components/StatsBand";
import { getCaravans, getStats } from "@/lib/api";
import { ABOUT_PARAGRAPHS, ORG, WHY_US } from "@/lib/content";

export const revalidate = 60; // seconds; keep equal to REVALIDATE in lib/api.ts
export const metadata: Metadata = { title: "نبذة عنا" };

export default async function AboutPage() {
  const [stats, list] = await Promise.all([getStats(), getCaravans(1, 6)]);
  const covers = (list?.data ?? []).map((c) => c.cover).filter((c): c is string => !!c && !/^https?:/.test(c));

  return (
    <>
      <PageHero title="من نحن؟" image="/design/about-village-path.jpg" position="center 92%"
        action={<ArrowButton href="/volunteer" arrow={false}>تطوّع معنا</ArrowButton>}>
        <p>{ORG.registration}</p>
        {ABOUT_PARAGRAPHS.map((p) => <p key={p}>{p}</p>)}
      </PageHero>

      <AboutTabs><Collage images={covers} /></AboutTabs>

      {/* Why us: photo on the right, white card overlapping it on the left */}
      <section className="mx-auto max-w-[80rem] px-6 py-20">
        <div className="grid items-center lg:grid-cols-2">
          <div className="overflow-hidden rounded-[20px] bg-brand-800">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/design/athar-banner.jpg" alt="أثر — طيب الأثر لا يُنسى: من أنشطة الجمعية" className="aspect-[529/331] w-full object-cover" />
          </div>
          <div className="relative z-10 rounded-[20px] bg-white p-8 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.18)] max-lg:mx-4 max-lg:-mt-12 md:p-10 lg:-ms-24">
            <h2 className="text-[2rem] font-bold text-gold-500">{WHY_US.title}</h2>
            <p className="mt-4 text-xl leading-10 text-ink/80">{WHY_US.body}</p>
            <div className="mt-6"><ArrowButton href="/caravans" variant="green" size="sm">شاهد أثرنا</ArrowButton></div>
          </div>
        </div>
        {stats && (
          <div className="mt-20 flex justify-center rounded-[20px] border border-black/10 px-6 py-8">
            <StatsBand stats={stats} />
          </div>
        )}
      </section>
    </>
  );
}
