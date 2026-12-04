"use client";

import { useId, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import type { Attorney } from "@/data/attorneys";

const Pending = () => (
  <p className="border border-dashed border-charcoal/35 px-4 py-3 text-[13.5px] text-ink">[Pending client verification]</p>
);

const ListBlock = ({ title, items }: { title: string; items: string[] | null }) => (
  <div>
    <h3 className="font-sans text-[11px] font-bold uppercase tracking-[0.16em] text-champagne-deep">{title}</h3>
    {items?.length ? (
      <ul className="mt-4 space-y-3">
        {items.map((i) => (
          <li key={i} className="flex gap-3 text-[15px] leading-snug text-ink">
            <span aria-hidden className="mt-[6px] text-[8px] text-champagne-deep">◆</span>{i}
          </li>
        ))}
      </ul>
    ) : (
      <div className="mt-4"><Pending /></div>
    )}
  </div>
);

/** Tabbed profile content: keeps long credential lists short on screen. */
export function AttorneyTabs({ attorney }: { attorney: Attorney }) {
  const id = useId();
  const tabs = [
    { key: "bio", label: "Biography", short: "Biography" },
    { key: "creds", label: "Education & admissions", short: "Credentials" },
    { key: "work", label: "Practice & experience", short: "Practice" },
  ] as const;
  const [active, setActive] = useState<(typeof tabs)[number]["key"]>("bio");
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKey = (e: React.KeyboardEvent, i: number) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    const next = (i + (e.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length;
    setActive(tabs[next].key);
    refs.current[next]?.focus();
  };

  return (
    <div>
      <div role="tablist" aria-label={`${attorney.name} profile sections`} className="grid grid-cols-3 gap-2 md:flex">
        {tabs.map((t, i) => (
          <button
            key={t.key} ref={(el) => { refs.current[i] = el; }} role="tab" type="button"
            id={`${id}-tab-${t.key}`} aria-selected={active === t.key} aria-controls={`${id}-panel-${t.key}`} tabIndex={active === t.key ? 0 : -1}
            onClick={() => setActive(t.key)} onKeyDown={(e) => onKey(e, i)}
            className={cn(
              "min-h-[48px] border px-2 text-[11px] font-bold uppercase tracking-[0.08em] transition-colors md:px-5 md:text-xs md:tracking-[0.12em]",
              active === t.key ? "border-charcoal bg-charcoal text-ivory" : "border-charcoal/30 hover:border-charcoal",
            )}
          >
            <span className="md:hidden">{t.short}</span>
            <span className="hidden md:inline">{t.label}</span>
          </button>
        ))}
      </div>

      <div className="mt-8 border-t border-charcoal/20 pt-8">
        <div role="tabpanel" id={`${id}-panel-bio`} aria-labelledby={`${id}-tab-bio`} hidden={active !== "bio"}>
          {attorney.bio?.length ? (
            <div className="max-w-2xl space-y-5">
              {attorney.bio.map((p, i) => (
                <p key={i} className={cn("text-[17px] leading-[1.8] text-ink", i === 0 && "font-serif text-[19px] leading-[1.5] text-charcoal md:text-[22px]")}>{p}</p>
              ))}
            </div>
          ) : (
            <Pending />
          )}
        </div>

        <div role="tabpanel" id={`${id}-panel-creds`} aria-labelledby={`${id}-tab-creds`} hidden={active !== "creds"}>
          <div className="grid gap-10 md:grid-cols-2">
            <ListBlock title="Education" items={attorney.education} />
            <ListBlock title="Bar admissions" items={attorney.barAdmissions} />
          </div>
        </div>

        <div role="tabpanel" id={`${id}-panel-work`} aria-labelledby={`${id}-tab-work`} hidden={active !== "work"}>
          <div>
            <h3 className="font-sans text-[11px] font-bold uppercase tracking-[0.16em] text-champagne-deep">Practice areas</h3>
            {attorney.practiceAreas?.length ? (
              <ul className="mt-4 flex flex-wrap gap-2.5">
                {attorney.practiceAreas.map((p) => (
                  <li key={p} className="border border-charcoal/25 px-3.5 py-2 text-[13.5px] font-semibold text-ink">{p}</li>
                ))}
              </ul>
            ) : (
              <div className="mt-4"><Pending /></div>
            )}
          </div>
          <div className="mt-10 grid gap-10 md:grid-cols-2">
            <ListBlock title="Professional experience" items={attorney.experience} />
            {attorney.recognition && <ListBlock title="Professional recognition" items={attorney.recognition} />}
          </div>
        </div>
      </div>
    </div>
  );
}
