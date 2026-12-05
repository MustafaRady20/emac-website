import Link from "next/link";
import Logo from "./Logo";
import { ORG } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-brand-950 text-white/80">
      <div className="plus-field pointer-events-none absolute inset-y-0 left-0 w-1/3 opacity-30" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-6xl gap-10 px-6 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo light />
          <p className="mt-5 max-w-sm text-sm leading-7">{ORG.registration} نعمل على إيصال الخير بكرامة للأسر الأكثر احتياجاً.</p>
        </div>
        <div>
          <h2 className="mb-4 text-sm font-extrabold text-gold-400">روابط</h2>
          <ul className="space-y-2.5 text-sm">
            <li><Link className="hover:text-white" href="/">الرئيسية</Link></li>
            <li><Link className="hover:text-white" href="/about">من نحن</Link></li>
            <li><Link className="hover:text-white" href="/caravans">قوافلنا</Link></li>
            <li><Link className="hover:text-white" href="/volunteer">تطوّع معنا</Link></li>
          </ul>
        </div>
        <div>
          <h2 className="mb-4 text-sm font-extrabold text-gold-400">تابعنا</h2>
          <a href={ORG.facebook} target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-white/10 px-4 py-2.5 text-sm hover:bg-white/15">
            <svg viewBox="0 0 24 24" className="size-5" fill="currentColor" aria-hidden="true">
              <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5H16.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v2.3H8v3h2.5V21h3Z" />
            </svg>
            صفحتنا على فيسبوك
          </a>
        </div>
      </div>
      <div className="relative border-t border-white/10 py-5 text-center text-xs text-white/50">
        © {new Date().getFullYear()} {ORG.name}
      </div>
    </footer>
  );
}
