import { cn } from "@/lib/utils";

type Props = {
  /** "ink" for light backgrounds, "reversed" for dark ones. */
  tone?: "ink" | "reversed";
  /** Drop the initials (cleaner at favicon sizes). */
  noLetters?: boolean;
  className?: string;
};

/**
 * JAS monogram — "The Arch & Diamond".
 * Double arch (doorway to protection), a diamond (the registered mark), the initials
 * as keystone, and a base rule. Scales cleanly; set size with className (e.g. h-12 w-auto).
 */
export function LogoMark({ tone = "ink", noLetters, className }: Props) {
  const ink = tone === "ink" ? "#252A30" : "#F2EFE8";
  const accent = "#B6A584";
  return (
    <svg viewBox="0 0 60 76" role="img" aria-label="JAS monogram" className={cn("shrink-0", className)}>
      <path d="M3 74V30a27 27 0 0 1 54 0v44" fill="none" stroke={ink} strokeWidth="2.2" />
      <path d="M9.5 74V30.5a20.5 20.5 0 0 1 41 0V74" fill="none" stroke={accent} strokeWidth="0.9" />
      <path d="M30 31.5l5.5 6.5-5.5 6.5L24.5 38z" fill={accent} />
      {!noLetters && (
        <text
          x="30" y="62" textAnchor="middle" fill={ink} fontSize="19" fontWeight="600" letterSpacing="1.2"
          style={{ fontFamily: "var(--font-serif), 'Cormorant Garamond', Georgia, serif" }}
        >
          JAS
        </text>
      )}
      <path d="M0 74.5h60" stroke={ink} strokeWidth="2.2" />
    </svg>
  );
}
