"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, Search } from "lucide-react";
import { ArticleCard } from "@/components/cards/ArticleCard";
import { articles, articleCategories } from "@/data/articles";
import { cn } from "@/lib/utils";

const PAGE_SIZE = 8;

/** Insights list: category sidebar, search and numbered pagination. */
export function InsightsBrowser() {
  const [category, setCategory] = useState<string>("All");
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const top = useRef<HTMLDivElement>(null);
  const first = useRef(true);

  const counts = useMemo(() => {
    const c: Record<string, number> = { All: articles.length };
    for (const a of articles) c[a.category] = (c[a.category] ?? 0) + 1;
    return c;
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return articles.filter(
      (a) => (category === "All" || a.category === category) && (!q || `${a.title} ${a.excerpt} ${a.keyPoints.join(" ")}`.toLowerCase().includes(q)),
    );
  }, [category, query]);

  const pages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const current = Math.min(page, pages);
  const shown = filtered.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE);

  // Scroll back to the top of the list when the page changes (not on first render).
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    top.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [current]);

  const choose = (c: string) => { setCategory(c); setPage(1); };

  const pageBtn = "flex h-11 min-w-11 items-center justify-center border px-3 text-sm font-bold transition-colors disabled:opacity-35";

  return (
    <section className="bg-ivory pb-20 md:pb-28">
      <div className="container-page grid gap-12 lg:grid-cols-[minmax(0,1fr)_300px] lg:gap-16">
        {/* Articles */}
        <div ref={top} className="min-w-0 scroll-mt-32">
          {/* Mobile / tablet filters */}
          <div className="mb-8 lg:hidden">
            <form role="search" onSubmit={(e) => e.preventDefault()} className="flex border border-charcoal/35">
              <label htmlFor="insights-search-m" className="sr-only">Search insights</label>
              <input
                id="insights-search-m" type="search" value={query} onChange={(e) => { setQuery(e.target.value); setPage(1); }} placeholder="Search insights"
                className="min-w-0 flex-1 bg-transparent px-4 py-3.5 text-sm outline-none placeholder:text-ink/70"
              />
              <span className="flex w-12 items-center justify-center bg-charcoal text-ivory" aria-hidden><Search size={16} /></span>
            </form>
            <div role="group" aria-label="Filter by category" className="-mx-5 mt-4 flex gap-2.5 overflow-x-auto px-5 pb-2 [scrollbar-width:none] sm:-mx-8 sm:px-8 [&::-webkit-scrollbar]:hidden">
              {["All", ...articleCategories].map((c) => (
                <button
                  key={c} type="button" aria-pressed={category === c} onClick={() => choose(c)}
                  className={cn("min-h-[44px] shrink-0 whitespace-nowrap border px-4 text-xs font-bold uppercase tracking-[0.1em] transition-colors",
                    category === c ? "border-charcoal bg-charcoal text-ivory" : "border-charcoal/30")}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          <p className="border-b border-charcoal/25 pb-4 text-sm text-ink" aria-live="polite">
            {filtered.length} {filtered.length === 1 ? "article" : "articles"}
            {category !== "All" && <> in <strong className="font-semibold text-charcoal">{category}</strong></>}
            {query && <> matching “{query}”</>}
          </p>

          {shown.length ? (
            <div className="mt-10 grid gap-x-10 gap-y-14 md:grid-cols-2">
              {shown.map((a) => <ArticleCard key={a.slug} article={a} />)}
            </div>
          ) : (
            <p className="mt-14 text-lg text-ink">No articles match your search.</p>
          )}

          {pages > 1 && (
            <nav aria-label="Pagination" className="mt-16 flex flex-wrap items-center gap-2">
              <button type="button" className={cn(pageBtn, "border-charcoal/30 hover:bg-charcoal hover:text-ivory")} onClick={() => setPage(current - 1)} disabled={current === 1} aria-label="Previous page">
                <ChevronLeft size={16} />
              </button>
              {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
                <button
                  key={n} type="button" onClick={() => setPage(n)} aria-label={`Page ${n}`} aria-current={n === current ? "page" : undefined}
                  className={cn(pageBtn, n === current ? "border-charcoal bg-charcoal text-ivory" : "border-charcoal/30 hover:border-charcoal")}
                >
                  {n}
                </button>
              ))}
              <button type="button" className={cn(pageBtn, "border-charcoal/30 hover:bg-charcoal hover:text-ivory")} onClick={() => setPage(current + 1)} disabled={current === pages} aria-label="Next page">
                <ChevronRight size={16} />
              </button>
            </nav>
          )}
        </div>

        {/* Sidebar (desktop) */}
        <aside className="hidden lg:block">
          <div className="sticky top-32 space-y-10">
            <form role="search" onSubmit={(e) => e.preventDefault()} className="flex border border-charcoal/35">
              <label htmlFor="insights-search" className="sr-only">Search insights</label>
              <input
                id="insights-search" type="search" value={query} onChange={(e) => { setQuery(e.target.value); setPage(1); }} placeholder="Search insights"
                className="min-w-0 flex-1 bg-transparent px-4 py-3.5 text-sm outline-none placeholder:text-ink/70"
              />
              <span className="flex w-12 items-center justify-center bg-charcoal text-ivory" aria-hidden><Search size={16} /></span>
            </form>

            <div>
              <h2 className="font-serif text-[28px] font-medium">Categories</h2>
              <ul className="mt-4 border-t border-charcoal/25">
                {["All", ...articleCategories].map((c) => (
                  <li key={c} className="border-b border-charcoal/15">
                    <button
                      type="button" aria-pressed={category === c} onClick={() => choose(c)}
                      className={cn("flex w-full items-center justify-between gap-3 py-3.5 text-left text-[15px] transition-colors hover:text-champagne-deep", category === c ? "font-bold text-charcoal" : "text-ink")}
                    >
                      <span>{c === "All" ? "All articles" : c}</span>
                      <span className="text-xs tabular-nums text-ink">{counts[c] ?? 0}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="dark-surface bg-charcoal p-7 text-ivory">
              <p className="font-serif text-[26px] font-medium leading-[1.15]">Questions about your mark?</p>
              <p className="mt-3 text-sm leading-relaxed text-ivory/75">Request a consultation to discuss your situation with the firm.</p>
              <Link href="/contact" className="mt-6 inline-flex min-h-[48px] items-center bg-champagne px-6 text-xs font-bold uppercase tracking-[0.14em] text-charcoal transition-colors hover:bg-ivory">
                Request a Consultation
              </Link>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
