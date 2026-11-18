/**
 * Insights (brief §9). Titles are SAMPLE placeholders until the firm supplies
 * real articles. Replace with CMS content later.
 */
export const articleCategories = [
  "TTAB Updates",
  "Trademark Law",
  "USPTO Developments",
  "Trademark Infringement",
  "Intellectual Property Litigation",
  "Damages and Compensation",
] as const;

export type ArticleCategory = (typeof articleCategories)[number];

export type Article = {
  slug: string;
  title: string;
  category: ArticleCategory;
  excerpt: string;
  date: string | null;
  author: string | null;
  sample: boolean;
  /** Stock photograph (Unsplash). See public/images/CREDITS.md. */
  image: string;
  imageAlt: string;
};

const base = { date: null, author: null, sample: true } as const;

export const articles: Article[] = [
  { ...base, slug: "what-the-ttab-decides", title: "What the TTAB decides, and when a dispute belongs there", category: "TTAB Updates", excerpt: "[Excerpt placeholder. Article copy to be written and approved by the firm.]", image: "/images/insight-ttab.jpg", imageAlt: "A person reviewing a legal document" },
  { ...base, slug: "opposition-or-cancellation", title: "Opposition or cancellation: choosing the right path", category: "Trademark Law", excerpt: "[Excerpt placeholder.]", image: "/images/insight-trademark-law.jpg", imageAlt: "Shelves of law reference books" },
  { ...base, slug: "uspto-developments", title: "USPTO developments brand owners should follow", category: "USPTO Developments", excerpt: "[Excerpt placeholder.]", image: "/images/insight-uspto.jpg", imageAlt: "Modern concrete and timber office building" },
  { ...base, slug: "spotting-brand-misuse", title: "Spotting brand misuse before it spreads", category: "Trademark Infringement", excerpt: "[Excerpt placeholder.]", image: "/images/insight-infringement.jpg", imageAlt: "A wooden stamp resting on a legal document" },
  { ...base, slug: "preparing-for-trial", title: "Preparing a trademark case for trial", category: "Intellectual Property Litigation", excerpt: "[Excerpt placeholder.]", image: "/images/insight-litigation.jpg", imageAlt: "Two people reviewing papers at a table" },
  { ...base, slug: "profits-and-royalties", title: "How courts approach profits and royalties in trademark cases", category: "Damages and Compensation", excerpt: "[Excerpt placeholder.]", image: "/images/insight-damages.jpg", imageAlt: "Documents and a laptop on a wooden desk" },
];

export const getArticle = (slug: string) => articles.find((a) => a.slug === slug);
