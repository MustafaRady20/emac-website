"use client";

import { useState, type ReactNode } from "react";
import ArrowButton from "./ArrowButton";
import { ABOUT_TABS, ORG } from "@/lib/content";

/** The underlined tab row on white, then the green section showing the chosen tab beside the photo collage. */
export default function AboutTabs({ children }: { children: ReactNode }) {
  const [active, setActive] = useState(ABOUT_TABS[0].id);
  const tab = ABOUT_TABS.find((t) => t.id === active)!;

  return (
    <>
      <div role="tablist" aria-label="عن الجمعية" className="flex flex-wrap justify-center gap-x-14 gap-y-2 px-6 py-6">
        {ABOUT_TABS.map((t) => (
          <button key={t.id} role="tab" type="button" id={`tab-${t.id}`} aria-controls="about-panel" aria-selected={t.id === active}
            onClick={() => setActive(t.id)}
            className={`border-b-2 px-2 pb-1 text-[1.75rem] transition ${t.id === active ? "border-gold-500 font-bold text-gold-500" : "border-transparent text-ink hover:text-gold-600"}`}>
            {t.label}
          </button>
        ))}
      </div>

      <section className="bg-brand-900 py-20 text-white">
        <div className="mx-auto grid max-w-[80rem] items-center gap-14 px-6 lg:grid-cols-[1.1fr_1fr]">
          <div role="tabpanel" id="about-panel" aria-labelledby={`tab-${tab.id}`} key={tab.id} className="animate-rise">
            <p className="text-4xl font-bold text-gold-500">{tab.label}</p>
            <h2 className="mt-4 text-5xl font-bold leading-[1.45]">{tab.title}</h2>
            <div className="mt-6 space-y-3 text-lg leading-[2.1] text-white/90">
              {tab.body.map((p) => <p key={p}>{p}</p>)}
            </div>
            <div className="mt-10 flex flex-wrap gap-4">
              <ArrowButton href="/volunteer">تطوّع معنا</ArrowButton>
              <ArrowButton href={ORG.facebook} external>تواصل معنا</ArrowButton>
            </div>
          </div>
          {children}
        </div>
      </section>
    </>
  );
}
