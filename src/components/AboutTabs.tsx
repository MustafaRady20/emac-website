"use client";

import { useState } from "react";
import { ABOUT_TABS } from "@/lib/content";

export default function AboutTabs() {
  const [active, setActive] = useState(ABOUT_TABS[0].id);
  const tab = ABOUT_TABS.find((t) => t.id === active)!;

  return (
    <div>
      <div role="tablist" aria-label="عن الجمعية" className="mb-8 flex flex-wrap gap-2">
        {ABOUT_TABS.map((t) => (
          <button key={t.id} role="tab" type="button" aria-selected={t.id === active} onClick={() => setActive(t.id)}
            className={`rounded-xl px-5 py-2.5 text-sm font-bold transition ${t.id === active ? "bg-gold-500 text-white" : "bg-white/10 text-white hover:bg-white/15"}`}>
            {t.label}
          </button>
        ))}
      </div>
      <div role="tabpanel" key={tab.id} className="animate-rise">
        <p className="text-lg font-extrabold text-gold-400">{tab.label}</p>
        <h2 className="mt-2 text-3xl font-extrabold leading-snug text-white md:text-4xl">{tab.title}</h2>
        <ul className="mt-6 space-y-4 text-base leading-8 text-white/85">
          {tab.body.map((p) => (
            <li key={p} className="flex gap-3">
              <span className="mt-3 size-2 shrink-0 rounded-full bg-gold-400" aria-hidden="true" />
              <span>{p}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
