"use client";

import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { ArticleCard } from "@/components/cards/ArticleCard";
import { articles, articleCategories } from "@/data/articles";
import { cn } from "@/lib/utils";

/** Client-side category filter and search over the article list. */
export function InsightsBrowser() {
  const [category, setCategory] = useState<string>("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return articles.filter(
      (a) => (category === "All" || a.category === category) && (!q || `${a.title} ${a.excerpt}`.toLowerCase().includes(q)),
    );
  }, [category, query]);

  return (
    <section className="bg-ivory pb-24 md:pb-32">
      <div className="container-page">
        <div className="flex flex-wrap items-center justify-between gap-5 border-b border-charcoal/25 pb-9">
          <div role="group" aria-label="Filter by category" className="flex flex-wrap gap-2.5">
            {["All", ...articleCategories].map((c) => (
              <button
                key={c} type="button" aria-pressed={category === c} onClick={() => setCategory(c)}
                className={cn("min-h-[44px] border px-4 text-xs font-bold uppercase tracking-[0.1em] transition-colors",
                  category === c ? "border-charcoal bg-charcoal text-ivory" : "border-charcoal/30 hover:border-charcoal")}
              >
                {c}
              </button>
            ))}
          </div>
          <form role="search" onSubmit={(e) => e.preventDefault()} className="flex min-w-[min(100%,300px)] border border-charcoal/35">
            <label htmlFor="insights-search" className="sr-only">Search insights</label>
            <input
              id="insights-search" type="search" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search insights"
              className="min-w-0 flex-1 bg-transparent px-4 py-3.5 text-sm outline-none placeholder:text-ink/70"
            />
            <span className="flex w-12 items-center justify-center bg-charcoal text-ivory" aria-hidden><Search size={16} /></span>
          </form>
        </div>

        {filtered.length ? (
          <div className="mt-14 grid gap-x-10 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((a) => <ArticleCard key={a.slug} article={a} />)}
          </div>
        ) : (
          <p className="mt-14 text-lg text-ink">No articles match your search.</p>
        )}
      </div>
    </section>
  );
}
