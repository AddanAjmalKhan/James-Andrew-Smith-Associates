/**
 * Attorney profiles (brief §7). Names and photographs were supplied by the firm's lead.
 * Do NOT invent education, bar admissions, biographies or credentials: `null` renders a
 * clearly labelled placeholder until genuine details are supplied.
 */
export type Attorney = {
  slug: string;
  name: string;
  position: string | null;
  positionNote: string;
  photo: string | null;
  /** CSS object-position for the arch crop, e.g. "center 20%". */
  photoPosition?: string;
  bio: string | null;
  education: string[] | null;
  barAdmissions: string[] | null;
  practiceAreas: string[] | null;
  experience: string | null;
};

const pending = { bio: null, education: null, barAdmissions: null, practiceAreas: null, experience: null } as const;

export const attorneys: Attorney[] = [
  {
    slug: "james-andrew-smith",
    name: "James Andrew Smith",
    position: null,
    positionNote: "Reported founding attorney (position to be confirmed)",
    photo: "/team/james-andrew-smith.jpg",
    photoPosition: "center 25%",
    ...pending,
  },
  {
    slug: "samuel-d-sazer",
    name: "Samuel D. Sazer",
    position: null,
    positionNote: "Reported managing attorney (position to be confirmed)",
    photo: "/team/samuel-d-sazer.jpg",
    photoPosition: "center 18%",
    ...pending,
  },
  {
    slug: "jason-b-stephens",
    name: "Jason B. Stephens",
    position: null,
    positionNote: "[Position pending]",
    photo: "/team/jason-b-stephens.jpg",
    photoPosition: "center 25%",
    ...pending,
  },
];
