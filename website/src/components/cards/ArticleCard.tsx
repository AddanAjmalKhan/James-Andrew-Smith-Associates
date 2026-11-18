import Link from "next/link";
import { Eyebrow } from "@/components/ui/Heading";
import { Photo } from "@/components/ui/Photo";
import type { Article } from "@/data/articles";

export function ArticleCard({ article }: { article: Article }) {
  return (
    <Link href={`/insights/${article.slug}`} className="group block border-t border-charcoal/30 pt-6">
      <Photo src={article.image} alt={article.imageAlt} sizes="(min-width: 1024px) 400px, (min-width: 768px) 45vw, 80vw" className="h-48 w-full" />
      <Eyebrow className="mt-6 text-[11px]">{article.category}</Eyebrow>
      <h3 className="mt-3 text-[26px] font-medium leading-[1.12] transition-colors group-hover:text-champagne-deep md:text-[30px] md:leading-[1.1]">{article.title}</h3>
      <p className="mt-3.5 text-xs tracking-wide text-ink">
        {article.sample && "Sample headline · "}{article.date ?? "[Date]"} · {article.author ?? "[Author]"}
      </p>
    </Link>
  );
}
