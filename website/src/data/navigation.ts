export type NavItem = { label: string; href: string };

export const primaryNav: NavItem[] = [
  { label: "About", href: "/about" },
  { label: "Practice Areas", href: "/practice-areas" },
  { label: "TTAB", href: "/ttab-representation" },
  { label: "Damages", href: "/damages-compensation" },
  { label: "Attorneys", href: "/attorneys" },
  { label: "Insights", href: "/insights" },
  { label: "Contact", href: "/contact" },
];

export const footerNav = {
  practice: [
    { label: "TTAB Representation", href: "/ttab-representation" },
    { label: "Trademark Infringement", href: "/trademark-infringement" },
    { label: "Damages & Compensation", href: "/damages-compensation" },
    { label: "All Practice Areas", href: "/practice-areas" },
  ],
  firm: [
    { label: "About", href: "/about" },
    { label: "Attorneys", href: "/attorneys" },
    { label: "Case Experience", href: "/case-experience" },
    { label: "Insights", href: "/insights" },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Legal Disclaimer", href: "/legal-disclaimer" },
  ],
} satisfies Record<string, NavItem[]>;
