export type ProgramCategory =
  | "pr"
  | "business"
  | "study"
  | "work"
  | "family"
  | "visit"
  | "asylum"
  | "biz"
  | "fam"
  | "other";

export interface ProgramDetail {
  category: ProgramCategory;
  categoryLabel: string;
  title: string;
  description: string;
  slug?: string;
}

export interface ProgramFilter {
  id: "all" | ProgramCategory;
  label: string;
}

export function normalizeCategory(cat?: string): string {
  if (!cat) return "all";
  const c = cat.toLowerCase().trim();
  if (c === "fam" || c === "family") return "family";
  if (c === "biz" || c === "business") return "business";
  if (c === "other" || c === "visit") return "visit";
  if (c === "asylum" || c === "refugee" || c === "protection") return "asylum";
  return c;
}

export const PROGRAM_FILTERS: ProgramFilter[] = [
  { id: "all", label: "All" },
  { id: "pr", label: "Permanent residence" },
  { id: "family", label: "Sponsor family" },
  { id: "business", label: "Start a business" },
  { id: "study", label: "Study in Canada & Abroad" },
  { id: "work", label: "Work in Canada" },
  { id: "visit", label: "Visitor Visa" },
  { id: "asylum", label: "Asylum & Refugee" },
];

export const CATEGORY_TAGS: Record<string, string> = {
  pr: "Immigrate",
  business: "Business",
  biz: "Business",
  study: "Study",
  work: "Work",
  family: "Family",
  fam: "Family",
  visit: "Services",
  asylum: "Protection",
  other: "Services",
};

export const ALL_PROGRAMS: ProgramDetail[] = [
  {
    category: "pr",
    categoryLabel: "Immigrate",
    title: "Permanent Residence",
    description: "Live, work and settle in Canada for good. We map the right route for your profile.",
    slug: "permanent-residence",
  },
  {
    category: "pr",
    categoryLabel: "Immigrate",
    title: "Express Entry",
    description: "Canada’s points-based system for skilled workers. New high-wage job-offer points began on 3 November 2026.",
    slug: "express-entry",
  },
  {
    category: "pr",
    categoryLabel: "Immigrate",
    title: "Federal Skilled Worker",
    description: "For skilled professionals with foreign work experience, ranked through Express Entry.",
    slug: "federal-skilled-worker-program",
  },
  {
    category: "pr",
    categoryLabel: "Immigrate",
    title: "Canadian Experience Class",
    description: "For people who already have skilled work experience in Canada.",
    slug: "canadian-experience-class",
  },
  {
    category: "pr",
    categoryLabel: "Immigrate",
    title: "Federal Skilled Trades",
    description: "For qualified tradespeople with experience and a Canadian job offer or certificate.",
    slug: "federal-skilled-trades-program",
  },
  {
    category: "pr",
    categoryLabel: "Immigrate",
    title: "Provincial Nominee Program",
    description: "Provinces nominate workers and entrepreneurs who fit local needs.",
    slug: "provincial-nominee-program",
  },
  {
    category: "pr",
    categoryLabel: "Immigrate",
    title: "Atlantic Immigration Program",
    description: "An employer-led route to settle in Atlantic Canada.",
    slug: "atlantic-immigration-program",
  },
  {
    category: "pr",
    categoryLabel: "Immigrate",
    title: "Agri-Food Immigration Program",
    description: "A pilot for experienced workers in selected agri-food jobs.",
    slug: "agri-food-immigration-program",
  },
  {
    category: "pr",
    categoryLabel: "Immigrate",
    title: "Rural and Northern Immigration",
    description: "Settle in a participating smaller community that needs newcomers.",
    slug: "rural-and-northern-immigration-program",
  },
  {
    category: "pr",
    categoryLabel: "Immigrate",
    title: "Hong Kong to Canada",
    description: "Special pathways for Hong Kong graduates and workers. Availability changes, so we confirm the current status first.",
    slug: "hong-kong-to-canada",
  },
  {
    category: "business",
    categoryLabel: "Business",
    title: "Start-up Visa",
    description: "For founders with an innovative idea backed by a designated Canadian organization.",
    slug: "start-up-visa",
  },
  {
    category: "business",
    categoryLabel: "Business",
    title: "Provincial Business Programs",
    description: "Province-run streams for entrepreneurs and investors who will build a business locally.",
    slug: "provincial-business-program",
  },
  {
    category: "study",
    categoryLabel: "Study",
    title: "Study in Canada",
    description: "Designated school selection, admission support and your study permit application.",
    slug: "study-in-canada",
  },
  {
    category: "study",
    categoryLabel: "Study",
    title: "Study in Europe",
    description: "Course and country guidance with student visa preparation.",
    slug: "study-in-europe",
  },
  {
    category: "study",
    categoryLabel: "Study",
    title: "Australian Study Visa",
    description: "Guidance from application to student visa decision.",
    slug: "australian-study-visa",
  },
  {
    category: "work",
    categoryLabel: "Work",
    title: "Work Visa",
    description: "Employer-specific, open and post-graduation work permits matched to your situation.",
    slug: "work-visa",
  },
  {
    category: "visit",
    categoryLabel: "Visit & Travel",
    title: "Visitor Visa",
    description: "Visit family, travel or attend meetings in Canada.",
    slug: "visitor-visa",
  },
  {
    category: "visit",
    categoryLabel: "Citizenship & Naturalization",
    title: "Documentation and Naturalization",
    description: "Help with documents, citizenship applications and naturalization.",
    slug: "documentation-and-naturalization-services",
  },
  {
    category: "family",
    categoryLabel: "Family Sponsorship",
    title: "Spousal Sponsorship",
    description: "Reunite with your spouse or partner, including spousal open work permits.",
    slug: "spousal-sponsorship",
  },
  {
    category: "family",
    categoryLabel: "Family Sponsorship",
    title: "Child or Adopted Child Sponsorship",
    description: "Bring your dependent or adopted child to Canada.",
    slug: "child-sponsorship",
  },
  {
    category: "family",
    categoryLabel: "Family Sponsorship",
    title: "Parents and Grandparents Sponsorship",
    description: "Bring parents and grandparents to Canada, including the Super Visa for long visits.",
    slug: "parents-and-grandparents-sponsorship",
  },
  {
    category: "asylum",
    categoryLabel: "Refugee Protection",
    title: "In-Land Refugee Claims & Asylum Protection",
    description: "Legal representation and document preparation for Convention Refugees and Persons in Need of Protection before the IRB.",
    slug: "refugee-and-asylum",
  },
  {
    category: "asylum",
    categoryLabel: "Humanitarian Relief",
    title: "Humanitarian & Compassionate (H&C) Grounds",
    description: "Permanent residence applications for individuals with significant establishment in Canada and compelling hardship factors.",
    slug: "refugee-and-asylum",
  },
  {
    category: "asylum",
    categoryLabel: "Appeals & Protection",
    title: "Pre-Removal Risk Assessment (PRRA) & Refugee Appeals",
    description: "Protection review for individuals facing deportation orders and appeals to the Refugee Appeal Division (RAD).",
    slug: "refugee-and-asylum",
  },
];
