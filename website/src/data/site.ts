/**
 * Single source of truth for firm information (brief §2).
 * Anything unconfirmed is a placeholder string wrapped in brackets and
 * must NOT be replaced with invented data.
 */
export const site = {
  name: "James Andrew Smith & Associates",
  shortName: "JAS & Associates",
  tagline: "Premium Intellectual Property & Trademark Law Firm",
  established: 2012,
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.jaslegal.org",
  email: "info@jamesandrewassociates.com",
  phone: "819-900-2926",
  phoneHref: "tel:+18199002926",
  linkedin: "[LinkedIn profile pending]",
  hours: "Monday–Friday, 9:00 AM–5:00 PM, California local time",
  hoursShort: "Mon–Fri 9:00 AM–5:00 PM PT",
  address: {
    street: "6060 Center Dr, 10th Floor",
    city: "Los Angeles",
    region: "CA",
    postalCode: "90045",
    country: "United States",
  },
  mapQuery: "6060 Center Dr, 10th Floor, Los Angeles, CA 90045",
} as const;

export const hero = {
  headline: ["Protecting Intellectual Property.", "Enforcing Your Rights.", "Pursuing What Matters."],
  supporting:
    "Strategic intellectual property representation for businesses and brand owners navigating trademark disputes, TTAB proceedings, infringement matters, and financial remedies.",
};

export const disclaimers = {
  short:
    "Attorney advertising. The information on this website is for general informational purposes only and is not legal advice. Viewing this website or contacting the firm does not create an attorney-client relationship. Prior results do not guarantee a similar outcome.",
  review:
    "[Final legal notices subject to review by the firm’s attorneys under applicable California and other jurisdictional advertising and professional responsibility rules.]",
  form:
    "Submitting this form does not create an attorney-client relationship. Please do not send confidential or privileged information through this form; it is not a secure channel.",
  remedies: "Damages are never automatic or guaranteed. Every outcome depends on the facts, the evidence and the law.",
};
