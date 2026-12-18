import Image from "next/image";
import Link from "next/link";
import { ORG } from "@/lib/content";
import { CircleArrow } from "./ArrowButton";

const LINKS = [
  { href: "/", label: "الرئيسية" },
  { href: "/about", label: "نبذة عنا" },
  { href: "/caravans", label: "قوافلنا" },
  { href: "/volunteer", label: "تطوّع معنا" },
];

const FacebookIcon = ({ className = "size-5" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
    <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5H16.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.3H8v3h2.5V21h3Z" />
  </svg>
);
const PhoneIcon = ({ className = "size-5" }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
    <path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1l-2.3 2.2Z" />
  </svg>
);

/** Closing call to action (contact / volunteer), then the brand, links and contact columns. */
export default function Footer() {
  return (
    <footer className="bg-brand-950 text-white">
      {/* Call to action card */}
      <section className="bg-brand-glow">
        <div className="mx-auto max-w-[80rem] px-6 py-20">
          <div className="relative overflow-hidden rounded-4xl border border-white/10 bg-white/[0.04] px-8 py-14 text-center md:px-16">
            <div className="plus-field pointer-events-none absolute inset-y-0 left-0 w-40 opacity-30 max-md:hidden" aria-hidden="true" />
            <div className="plus-field pointer-events-none absolute inset-y-0 right-0 w-40 opacity-30 max-md:hidden" aria-hidden="true" />
            <p className="text-2xl font-bold text-gold-400">{ORG.tagline}</p>
            <h2 className="mt-3 text-5xl font-bold leading-tight">هل تريد أن تعرف أكثر؟</h2>
            <p className="mx-auto mt-5 max-w-2xl text-xl leading-9 text-white/80">تابع أخبار قوافلنا أولًا بأول، وتواصل معنا للتبرع أو للاستفسار عن أي حالة.</p>
            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <a href={`tel:${ORG.phone}`}
                className="group inline-flex h-14 items-center gap-4 rounded-2xl bg-gold-500 ps-6 pe-4 text-lg font-bold text-white shadow-[0_18px_40px_-12px_rgba(0,0,0,0.5)] transition hover:bg-gold-600">
                <span>اتصل بنا <span dir="ltr" className="ms-1 font-sans tracking-wide">{ORG.phone}</span></span>
                <span className="transition group-hover:-translate-x-1"><CircleArrow /></span>
              </a>
              <a href={ORG.facebook} target="_blank" rel="noopener noreferrer"
                className="inline-flex h-14 items-center gap-3 rounded-2xl border border-white/70 px-6 text-lg font-bold transition hover:bg-white hover:text-brand-900">
                <FacebookIcon /> تابعنا على فيسبوك
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Columns */}
      <div className="mx-auto grid max-w-[80rem] gap-10 px-6 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Link href="/" aria-label={ORG.name} className="inline-flex rounded-2xl bg-white px-4 py-2">
            <Image src="/logo.png" alt={ORG.name} width={478} height={171} className="h-12 w-auto" />
          </Link>
          <p className="mt-5 max-w-sm text-lg leading-8 text-white/65">{ORG.registration}</p>
        </div>
        <nav aria-label="روابط الموقع">
          <h3 className="text-xl font-bold text-gold-400">روابط سريعة</h3>
          <ul className="mt-4 space-y-2 text-lg">
            {LINKS.map((l) => (
              <li key={l.href}><Link href={l.href} className="text-white/75 transition hover:text-white">{l.label}</Link></li>
            ))}
          </ul>
        </nav>
        <div>
          <h3 className="text-xl font-bold text-gold-400">للتواصل والتبرع</h3>
          <ul className="mt-4 space-y-3 text-lg">
            <li>
              <a href={`tel:${ORG.phone}`} className="inline-flex items-center gap-3 text-white/75 transition hover:text-white">
                <span className="grid size-9 place-items-center rounded-full bg-white/10"><PhoneIcon className="size-4" /></span>
                <span dir="ltr">{ORG.phone}</span>
              </a>
            </li>
            <li>
              <a href={ORG.facebook} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-3 text-white/75 transition hover:text-white">
                <span className="grid size-9 place-items-center rounded-full bg-white/10"><FacebookIcon className="size-4" /></span>
                <span dir="ltr">{ORG.facebookLabel}</span>
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <p className="mx-auto max-w-[80rem] px-6 py-5 text-base text-white/50">
          © {new Date().getFullYear().toLocaleString("ar-EG", { useGrouping: false })} {ORG.name} — جميع الحقوق محفوظة
        </p>
      </div>
    </footer>
  );
}
