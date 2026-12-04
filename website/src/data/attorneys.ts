/**
 * Attorney profiles (brief §7).
 *
 * Names, photographs and the profile text below were supplied by the project team (compiled from
 * public sources). They are NOT yet confirmed by the attorneys or the firm. Until each attorney
 * approves their profile, pages show a "pending confirmation" notice (see AttorneyTabs and the profile page).
 * `verificationNotes` are internal and are not rendered. Do not add credentials that were not supplied.
 */
export type Attorney = {
  slug: string;
  name: string;
  position: string | null;
  positionNote: string;
  photo: string | null;
  /** CSS object-position for the arch crop, e.g. "center 20%". */
  photoPosition?: string;
  /** Biography paragraphs. */
  bio: string[] | null;
  education: string[] | null;
  barAdmissions: string[] | null;
  practiceAreas: string[] | null;
  experience: string[] | null;
  recognition: string[] | null;
  /** Internal: items the source flagged as needing confirmation. Not displayed. */
  verificationNotes?: string[];
};

export const attorneys: Attorney[] = [
  {
    slug: "james-andrew-smith",
    name: "James Andrew Smith",
    position: "Senior Partner",
    positionNote: "Senior Partner",
    photo: "/team/james-andrew-smith.jpg",
    photoPosition: "center 25%",
    bio: [
      "James Andrew Smith is a California-admitted attorney with experience in legal practice, including criminal law and appellate matters. His professional background includes legal education at Ave Maria School of Law and undergraduate studies reported at the University of California, Berkeley. His legal interests encompass advocacy, legal research, appellate proceedings and the representation of clients in complex legal matters.",
    ],
    education: [
      "Juris Doctor (J.D.) — Ave Maria School of Law",
      "Undergraduate education — University of California, Berkeley (reported; degree details to be confirmed)",
    ],
    barAdmissions: ["State Bar of California", "Admitted: June 1, 2005", "Current public status: Active"],
    practiceAreas: ["Criminal Law", "Appellate Practice", "Appeals and Legal Advocacy", "Estate Planning (reported in third-party legal directories)"],
    experience: [
      "California-admitted attorney since 2005.",
      "Public attorney records associate James Andrew Smith with Palladium Law Group in Alamo, California.",
    ],
    recognition: null,
    verificationNotes: ["Detailed employment history and founding role at James Andrew Smith & Associates require confirmation."],
  },
  {
    slug: "samuel-d-sazer",
    name: "Samuel D. Sazer",
    position: "Managing Director",
    positionNote: "Managing Director",
    photo: "/team/samuel-d-sazer.jpg",
    photoPosition: "center 18%",
    bio: [
      "Samuel D. Sazer is an experienced commercial litigation and intellectual property attorney whose practice focuses on complex business disputes and intellectual property matters. His legal experience includes representing businesses and corporate clients in state and federal courts throughout the United States.",
      "He has extensive experience handling trademark infringement disputes, trade secret litigation, copyright matters, antitrust disputes and complex commercial litigation. Before his appointment as Managing Director at James Andrew Smith & Associates, his professional background included practicing at international law firms and representing Fortune 500 companies and other prominent businesses.",
    ],
    education: ["Juris Doctor (J.D.) — UCLA School of Law", "Order of the Coif", "Bachelor of Arts (B.A.), Political Science — Tufts University"],
    barAdmissions: [
      "State Bar of California",
      "United States District Court for the Northern District of California",
      "United States District Court for the Central District of California",
    ],
    practiceAreas: [
      "Intellectual Property Law", "Trademark Litigation", "Copyright Litigation", "Trade Secret Litigation", "Commercial Litigation",
      "Business Disputes", "Antitrust Litigation", "Real Estate Litigation", "Complex Civil Litigation",
    ],
    experience: [
      "Senior Counsel at Buchalter, San Francisco",
      "Previously practiced at two international law firms",
      "Represented Fortune 500 companies and other prominent corporate clients",
      "Experience representing clients in state and federal courts across the United States",
      "Handled trademark infringement, trade secret and complex commercial litigation matters",
    ],
    recognition: [
      "Best Lawyers in America — Ones to Watch, Commercial Litigation (2026–2027)",
      "Order of the Coif, UCLA School of Law",
      "Winner of the annual Roscoe Pound Moot Court Competition",
    ],
    verificationNotes: ["Source text was cut off after the recognition list; further items may exist.", "Position (Managing Director) came from a chat message; which person holds which title was inferred from the brief and needs confirmation."],
  },
  {
    slug: "jason-b-stephens",
    name: "Jason B. Stephens",
    position: "Senior Partner",
    positionNote: "Senior Partner",
    photo: "/team/jason-b-stephens.jpg",
    photoPosition: "center 25%",
    bio: [
      "Jason B. Stephens is an accomplished American trial attorney with nearly three decades of experience representing individuals and families in serious personal injury and wrongful death matters. His legal practice focuses on complex litigation involving catastrophic injuries, commercial vehicle accidents, trucking incidents and corporate negligence.",
      "He is recognized for his courtroom advocacy and commitment to securing meaningful outcomes for clients. His professional background also includes teaching Advanced Trial Advocacy at Baylor Law School and participating in professional legal associations.",
    ],
    education: [
      "Juris Doctor (J.D.) — Baylor University School of Law, 1997",
      "Master of Business Administration (M.B.A.) — Baylor University, 1997",
      "Bachelor of Business Administration (B.B.A.) — Texas Christian University, 1994",
    ],
    barAdmissions: [
      "Texas",
      "Oklahoma",
      "Colorado",
      "United States District Courts for the Eastern and Northern Districts of Texas",
      "United States Court of Appeals for the Fifth Circuit",
    ],
    practiceAreas: [
      "Personal Injury Litigation", "Wrongful Death", "Commercial Trucking Accidents", "Catastrophic Injuries", "Brain Injuries",
      "Motor Vehicle Accidents", "Construction Accidents", "Oilfield and Workplace Injuries", "Premises Liability",
    ],
    experience: [
      "Founder of Stephens Law Firm, PLLC",
      "Former Attorney at Nix Patterson & Roach, LLP",
      "Former Attorney at Kelly Hart & Hallman LLP",
      "Former Adjunct Professor of Advanced Trial Advocacy at Baylor University School of Law (2005–2007)",
      "Nearly three decades of legal experience",
    ],
    recognition: [
      "Fellow of the American College of Trial Lawyers (2024)",
      "Best Lawyers in America recognition (since 2016)",
      "Texas Super Lawyers recognition",
    ],
    verificationNotes: ["Source text was cut off after the recognition list.", "Position (Senior Partner) came from a chat message; confirm it is this person."],
  },
];

/** One-sentence summary for cards, taken from the first sentence of the biography. */
export function attorneySummary(a: Attorney): string | null {
  const first = a.bio?.[0];
  if (!first) return null;
  // Split at a real sentence end, not after an initial such as 'Samuel D.'
  const sentence = first.split(/(?<=[a-z0-9)]{2}\.)\s+(?=[A-Z])/)[0];
  return sentence.length > 190 ? `${sentence.slice(0, 187).trimEnd()}…` : sentence;
}
