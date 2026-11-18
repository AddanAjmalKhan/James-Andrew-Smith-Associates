/**
 * Client-provided figures (brief §6). ALL ARE UNVERIFIED.
 * They render only when NEXT_PUBLIC_PUBLISH_STATS === "true"; otherwise the
 * statistics section shows a neutral "pending verification" state.
 *
 * To approve: confirm each figure with the firm, set `verified: true`, and set
 * the env flag. The $15M+ figure must state what it represents.
 */
export type Stat = {
  id: string;
  value: string;
  /** Compact form for large display type (defaults to `value`). */
  short?: string;
  label: string;
  note?: string;
  verified: boolean;
};

export const statsPublished = process.env.NEXT_PUBLIC_PUBLISH_STATS === "true";

export const stats: Stat[] = [
  { id: "total-cases", value: "50+", label: "Total cases handled", verified: false },
  { id: "ttab", value: "100+", label: "TTAB proceedings", verified: false },
  { id: "oppositions", value: "40+", label: "Successful opposition proceedings", verified: false },
  { id: "infringement", value: "100+", label: "Trademark infringement cases", verified: false },
  { id: "won", value: "80+", label: "Cases won in court", verified: false },
  { id: "settlements", value: "50+", label: "Successful settlements", verified: false },
  {
    id: "recoveries",
    value: "$15 million+",
    short: "$15M+",
    label: "Damages recovered for clients",
    note: "[Category to be confirmed: court-awarded damages, settlements, collected recoveries, or a verified combination]",
    verified: false,
  },
];

/** The four headline figures shown on the homepage (brief §6 recommended presentation). */
export const homeStatIds = ["ttab", "oppositions", "won", "recoveries"] as const;
