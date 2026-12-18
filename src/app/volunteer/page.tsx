import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import VolunteerForm from "@/components/VolunteerForm";
import Reveal from "@/components/Reveal";
import { JOIN_US, VOLUNTEER_STEPS } from "@/lib/content";

export const metadata: Metadata = {
  title: "تطوّع معنا",
  description: "سجّل كمتطوع مع جمعية هدى المصطفى للأعمال الخيرية وشارك في القوافل والتوزيع والإعمار.",
};

export default function VolunteerPage() {
  return (
    <>
      <PageHero title={JOIN_US.title} image="/design/volunteer-banner.jpg">
        <p>{JOIN_US.body}</p>
      </PageHero>
      <section className="mx-auto max-w-4xl px-6 py-14">
        <div className="mb-10 text-center"><h2 className="section-title">طلب التطوع</h2></div>
        <ol className="mb-12 grid gap-4 sm:grid-cols-3">
          {VOLUNTEER_STEPS.map((st, i) => (
            <Reveal as="li" key={st.title} delay={i * 90}
              className="relative rounded-[20px] border border-black/10 bg-cream p-5 text-center">
              <span className="mx-auto grid size-12 place-items-center rounded-full bg-brand-900 text-2xl font-bold text-gold-400">{(i + 1).toLocaleString("ar-EG")}</span>
              <h3 className="mt-3 text-2xl font-bold text-brand-900">{st.title}</h3>
              <p className="mt-1 text-lg leading-8 text-muted">{st.body}</p>
            </Reveal>
          ))}
        </ol>
        <p className="mb-8 text-center text-xl text-muted">املأ البيانات التالية، وسيراجع فريق المتطوعين طلبك ويتواصل معك. الحقول المميزة بـ <span className="text-gold-600">*</span> مطلوبة.</p>
        <VolunteerForm />
      </section>
    </>
  );
}
