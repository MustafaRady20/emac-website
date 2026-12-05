import { ORG } from "@/lib/content";

/** The design's closing band (title, line, gold pill button) followed by the social links row. */
export default function Footer() {
  return (
    <footer className="mt-5 bg-brand-900 text-white">
      <section className="mx-auto max-w-3xl px-6 py-20 text-center">
        <p className="text-lg text-white/60">{ORG.tagline}</p>
        <h2 className="mt-5 text-4xl font-bold">هل تريد أن تعرف أكثر؟</h2>
        <p className="mt-5 text-lg text-white/85">تابع أخبار قوافلنا أولًا بأول، وتواصل معنا للتبرع أو للاستفسار عن أي حالة.</p>
        <a href={`tel:${ORG.phone}`}
          className="mt-10 inline-grid h-[3.6rem] min-w-56 place-items-center rounded-full bg-gold-500 px-8 text-lg font-bold text-white shadow-[0_18px_40px_-12px_rgba(0,0,0,0.5)] transition hover:bg-gold-600">
          تواصل معنا <span dir="ltr" className="-mt-1 text-sm text-white/85">{ORG.phone}</span>
        </a>
      </section>
      <div className="border-t border-white/20">
        <div className="mx-auto flex max-w-[80rem] flex-wrap items-center justify-between gap-4 px-6 py-6">
          <div className="flex items-center gap-8">
            <a href={ORG.facebook} target="_blank" rel="noopener noreferrer" aria-label="فيسبوك" className="opacity-90 hover:opacity-100">
              <svg viewBox="0 0 24 24" className="size-5" fill="currentColor" aria-hidden="true">
                <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5H16.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.3H8v3h2.5V21h3Z" />
              </svg>
            </a>
            <a href={`tel:${ORG.phone}`} aria-label="اتصل بنا" className="opacity-90 hover:opacity-100">
              <svg viewBox="0 0 24 24" className="size-5" fill="currentColor" aria-hidden="true">
                <path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1l-2.3 2.2Z" />
              </svg>
            </a>
          </div>
          <p className="text-sm text-white/60">© {new Date().getFullYear()} {ORG.name}</p>
        </div>
      </div>
    </footer>
  );
}
