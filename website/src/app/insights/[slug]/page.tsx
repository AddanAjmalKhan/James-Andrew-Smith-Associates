import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaSection } from "@/components/sections/CtaSection";
import { InlineCta } from "@/components/sections/InlineCta";
import { ArticleCard } from "@/components/cards/ArticleCard";
import { Eyebrow } from "@/components/ui/Heading";
import { Photo } from "@/components/ui/Photo";
import { buildMetadata } from "@/lib/metadata";
import { articles, getArticle, readMinutes } from "@/data/articles";

type Params = { slug: string };

export const dynamicParams = false;
export const generateStaticParams = (): Params[] => articles.map((a) => ({ slug: a.slug }));

export async function generateMetadata({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) return {};
  return buildMetadata({ title: a.title, description: a.excerpt, path: `/insights/${slug}` });
}

const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

/** Article template (brief §9). Articles are drafts pending attorney review (see data/articles.ts). */
export default async function ArticlePage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  const related = articles.filter((a) => a.slug !== article.slug && a.category === article.category).slice(0, 3);
  const more = [...related, ...articles.filter((a) => a.slug !== article.slug && !related.includes(a))].slice(0, 3);

  return (
    <>
      <article>
        <header className="container-page pb-12 pt-10 md:pt-14">
          <nav aria-label="Breadcrumb" className="text-xs tracking-wide text-ink">
            <Link href="/" className="hover:underline">Home</Link> / <Link href="/insights" className="hover:underline">Insights</Link> / {article.category}
          </nav>
          <Eyebrow className="mt-10">{article.category}</Eyebrow>
          <h1 className="mt-5 max-w-4xl text-balance text-display-xl font-medium">{article.title}</h1>
          <p className="mt-6 max-w-2xl text-lg leading-[1.7] text-ink">{article.excerpt}</p>
          <p className="mt-6 text-[13px] tracking-wide text-ink">
            {article.author ?? "[Author]"} · {article.date ?? "[Publication date]"} · {readMinutes(article)} min read
            {article.draft && <span className="ml-3 inline-block border border-champagne-deep px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.14em] text-champagne-deep">Draft · pending attorney review</span>}
          </p>
        </header>

        <div className="container-page">
          <Photo src={article.image} alt={article.imageAlt} priority sizes="(min-width: 1440px) 1344px, 95vw" className="h-[clamp(220px,32vw,460px)] w-full" />

          <div className="grid gap-12 pb-20 pt-14 lg:grid-cols-[260px_1fr] lg:gap-20">
            <aside className="self-start border-t border-charcoal/30 pt-5 lg:sticky lg:top-32">
              <Eyebrow className="text-[11px]">In this article</Eyebrow>
              <ol className="mt-4 space-y-2.5 text-sm leading-snug">
                {article.sections.map((s, i) => (
                  <li key={s.heading}>
                    <a href={`#${slugify(s.heading)}`} className="text-ink transition-colors hover:text-charcoal">
                      <span className="mr-2 font-serif italic text-champagne-deep">{String(i + 1).padStart(2, "0")}</span>{s.heading}
                    </a>
                  </li>
                ))}
              </ol>
            </aside>

            <div className="max-w-[720px]">
              <div className="border-l-2 border-champagne bg-soft px-6 py-6">
                <Eyebrow className="text-[11px]">Key points</Eyebrow>
                <ul className="mt-3 space-y-2.5 text-[15.5px] leading-relaxed">
                  {article.keyPoints.map((p) => (
                    <li key={p} className="flex gap-3"><span className="text-champagne-deep">◆</span>{p}</li>
                  ))}
                </ul>
              </div>

              {article.sections.map((s) => (
                <section key={s.heading} id={slugify(s.heading)} className="scroll-mt-32">
                  <h2 className="mt-12 text-[clamp(1.7rem,2.6vw,2.4rem)] font-medium leading-[1.15]">{s.heading}</h2>
                  {s.text.map((t, i) => (
                    <p key={i} className="mt-5 text-[17.5px] leading-[1.85] text-[#2f343a]">{t}</p>
                  ))}
                </section>
              ))}

              <InlineCta className="mt-14" title="Have a question about your own mark?" text="Request a consultation to discuss your situation with the firm." />

              <p className="mt-10 bg-soft p-6 text-[13px] leading-relaxed text-ink">
                This article is for general information only and is not legal advice. Reading it does not create an attorney-client relationship. Laws, fees and deadlines change; consult an attorney about your situation. Attorney advertising.
              </p>
            </div>
          </div>
        </div>
      </article>

      <section className="border-t border-charcoal/15 bg-ivory py-16 md:py-20">
        <div className="container-page">
          <h2 className="text-display-md font-medium">More <em className="italic text-champagne-deep">insights</em></h2>
          <div className="mt-10 grid gap-10 md:grid-cols-3">
            {more.map((a) => <ArticleCard key={a.slug} article={a} />)}
          </div>
        </div>
      </section>
      <CtaSection />
    </>
  );
}
