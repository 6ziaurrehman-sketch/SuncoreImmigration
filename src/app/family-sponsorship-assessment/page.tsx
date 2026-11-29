import type { Metadata } from "next";
import FamilySponsorshipAssessmentForm from "@/components/forms/FamilySponsorshipAssessmentForm";

export const metadata: Metadata = {
  title: "Family Sponsorship Assessment | Suncore Immigration Solutions",
  description:
    "Complete the Family Sponsorship Assessment Form. Evaluated by our authorized Canadian immigration lawyers and RCIC consultants in Toronto and Calgary for spouse, partner, child, parent, and grandparent sponsorship.",
  alternates: {
    canonical: "/family-sponsorship-assessment",
  },
  openGraph: {
    title: "Family Sponsorship Assessment | Suncore Immigration Solutions",
    description:
      "Preliminary evaluation for Canadian citizens and permanent residents sponsoring spouses, common-law partners, dependent children, parents, and grandparents.",
    url: "https://suncoreimmigration.com/family-sponsorship-assessment",
    siteName: "Suncore Immigration Solutions",
    locale: "en_CA",
    type: "website",
  },
};

export default function FamilySponsorshipAssessmentPage() {
  return <FamilySponsorshipAssessmentForm />;
}
