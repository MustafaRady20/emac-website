import type { ReactNode } from "react";
import Reveal from "./Reveal";
import { SERVICES } from "@/lib/content";

const ICONS: Record<(typeof SERVICES)[number]["icon"], ReactNode> = {
  basket: <path d="M4 10h16l-1.5 9a2 2 0 0 1-2 1.7h-9a2 2 0 0 1-2-1.7L4 10Zm4 0 3-6m5 6-3-6M9 14v3m6-3v3" />,
  home: <path d="M3 11.5 12 4l9 7.5M5.5 9.5V20h13V9.5M10 20v-5.5h4V20" />,
  ring: <><circle cx="12" cy="14.5" r="5.5" /><path d="m9.5 4.5 2.5 3.5 2.5-3.5-1-1.5h-3l-1 1.5Z" /></>,
  tools: <path d="M14.5 6.5a4 4 0 0 0 5 5L12 19a2.1 2.1 0 0 1-3-3l7.5-7.5Zm0 0L17 4M5 5l5 5M4 8l4-4" />,
  coins: <><ellipse cx="9" cy="7" rx="5" ry="2.5" /><path d="M4 7v4c0 1.4 2.2 2.5 5 2.5s5-1.1 5-2.5V7M10 16.5c.9 1.2 2.8 2 5 2 2.8 0 5-1.1 5-2.5v-4c0-1.4-2.2-2.5-5-2.5" /></>,
  book: <path d="M12 6.5C10 5 7 4.5 4 5v13c3-.5 6 0 8 1.5m0-13c2-1.5 5-2 8-1.5v13c-3-.5-6 0-8 1.5m0-13v13" />,
};

/** Grid of what the association offers, on the green background. */
export default function Services() {
  return (
    <ul className="grid gap-4 sm:grid-cols-2">
      {SERVICES.map((s, i) => (
        <Reveal as="li" key={s.title} delay={i * 80}
          className="group rounded-[20px] border border-white/10 bg-white/[0.04] p-5 transition hover:border-gold-500/50 hover:bg-white/[0.08]">
          <div className="flex items-start gap-4">
            <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-gold-500/15 text-gold-400 transition group-hover:bg-gold-500 group-hover:text-white">
              <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                {ICONS[s.icon]}
              </svg>
            </span>
            <div>
              <h3 className="text-2xl font-bold leading-tight">{s.title}</h3>
              <p className="mt-1.5 text-lg leading-8 text-white/70">{s.body}</p>
            </div>
          </div>
        </Reveal>
      ))}
    </ul>
  );
}
