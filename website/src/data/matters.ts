/** Anonymized representative matters (brief §8). Only firm-approved descriptions may be added. */
export type Matter = { category: string; title: string; forum: string };

export const matterCategories: Matter[] = [
  { category: "Trademark Opposition", title: "Opposition proceeding", forum: "USPTO TTAB" },
  { category: "Trademark Cancellation", title: "Cancellation proceeding", forum: "USPTO TTAB" },
  { category: "Trademark Infringement", title: "Infringement matter", forum: "[Forum pending]" },
  { category: "Intellectual Property Litigation", title: "IP litigation matter", forum: "[Forum pending]" },
  { category: "Financial Recovery", title: "Monetary recovery matter", forum: "[Forum pending]" },
];
