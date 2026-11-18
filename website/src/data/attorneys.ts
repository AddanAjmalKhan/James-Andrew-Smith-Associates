/**
 * Attorney profiles (brief §7). Do NOT invent education, bar admissions,
 * biographies or credentials. `null` renders a clearly labelled placeholder.
 */
export type Attorney = {
  slug: string;
  name: string;
  position: string | null;
  positionNote: string;
  photo: string | null;
  bio: string | null;
  education: string[] | null;
  barAdmissions: string[] | null;
  practiceAreas: string[] | null;
  experience: string | null;
};

export const attorneys: Attorney[] = [
  {
    slug: "james-andrew-smith",
    name: "James Andrew Smith",
    position: null,
    positionNote: "Reported founding attorney (position to be confirmed)",
    photo: null, bio: null, education: null, barAdmissions: null, practiceAreas: null, experience: null,
  },
  {
    slug: "samuel-d-sazer",
    name: "Samuel D. Sazer",
    position: null,
    positionNote: "Reported managing attorney (position to be confirmed)",
    photo: null, bio: null, education: null, barAdmissions: null, practiceAreas: null, experience: null,
  },
  {
    slug: "third-attorney",
    name: "[Third attorney name pending]",
    position: null,
    positionNote: "[Position pending]",
    photo: null, bio: null, education: null, barAdmissions: null, practiceAreas: null, experience: null,
  },
];
