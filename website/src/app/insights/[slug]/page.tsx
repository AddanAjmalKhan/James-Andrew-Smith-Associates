import Link from "next/link";
import { notFound } from "next/navigation";
import { CtaSection } from "@/components/sections/CtaSection";
import { Eyebrow } from "@/components/ui/Heading";
import { Photo } from "@/components/ui/Photo";
import { buildMetadata } from "@/lib/metadata";
import { articles, getArticle } from "@/data/articles";

type Params = { slug: string };

export const dynamicParams = false;
export const generateStaticParams = (): Params[] => articles.map((a) => ({ slug: a.slug }));

export async function generateMetadata({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const a = getArticle(slug);
  if (!a) return {};
  return buildMetadata({ title: a.title, description: a.excerpt, path: `/insights/${slug}` });
}

/** Article template (brief §9). Body copy is placeholder until the firm supplies articles or a CMS is connected. */
export default async function ArticlePage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  return (
    <>
      <article>
        <header className="container-page pb-12 pt-12 md:pt-20">
          <nav aria-label="Breadcrumb" className="text-xs tracking-wide text-ink">
            <Link href="/" className="hover:underline">Home</Link> / <Link href="/insights" className="hover:underline">Insights</Link> / {article.category}
          </nav>
          <Eyebrow className="mt-12">{article.category}</Eyebrow>
          <h1 className="mt-5 max-w-4xl text-display-xl font-medium">{article.title}</h1>
          <p className="mt-7 text-[13px] tracking-wide text-ink">{article.author ?? "[Author]"} · {article.date ?? "[Publication date]"} · [X] min read</p>
        </header>
        <div className="container-page">
          <Photo src={article.image} alt={article.imageAlt} priority sizes="(min-width: 1440px) 1344px, 95vw" className="h-[clamp(220px,34vw,480px)] w-full" />
          <div className="grid gap-12 pb-24 pt-16 lg:grid-cols-[260px_1fr] lg:gap-20">
            <aside className="self-start border-t border-charcoal/30 pt-5">
              <Eyebrow className="text-[11px]">In this article</Eyebrow>
              <p className="mt-4 text-sm text-ink">[Section index]</p>
            </aside>
            <div className="max-w-[720px]">
              <p className="font-serif text-[28px] leading-[1.4]">[Standfirst placeholder. A one- or two-sentence summary of the article.]</p>
              <p className="mt-6 text-lg leading-[1.85]">[Body copy placeholder. Article text to be written and reviewed by the firm’s attorneys before publication.]</p>
              <h2 className="mt-12 text-4xl font-medium leading-[1.1]">[Section heading]</h2>
              <p className="mt-6 text-lg leading-[1.85]">[Body copy placeholder.]</p>
              <p className="mt-14 bg-soft p-7 text-[13px] leading-relaxed text-ink">
                This article is for general information only and is not legal advice. Reading it does not create an attorney-client relationship.
              </p>
            </div>
          </div>
        </div>
      </article>
      <CtaSection />
    </>
  );
}
