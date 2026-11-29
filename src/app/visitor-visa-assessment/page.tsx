import type { Metadata } from "next";
import VisitorVisaAssessmentForm from "@/components/forms/VisitorVisaAssessmentForm";

export const metadata: Metadata = {
  title: "Assessment Form for Visitor Visa | Suncore Immigration Solutions",
  description:
    "Complete the Assessment Form for Visitor Visa. Evaluated by our authorized Canadian immigration consultants in Toronto and Calgary for 10-year multiple entry visas, super visas, tourism, and business visits.",
  alternates: {
    canonical: "/visitor-visa-assessment",
  },
  openGraph: {
    title: "Assessment Form for Visitor Visa | Suncore Immigration Solutions",
    description:
      "Preliminary evaluation for visitors to Canada for tourism, family visits, business delegations, and parent/grandparent super visas.",
    url: "https://suncoreimmigration.com/visitor-visa-assessment",
    siteName: "Suncore Immigration Solutions",
    locale: "en_CA",
    type: "website",
  },
};

export default function VisitorVisaAssessmentPage() {
  return <VisitorVisaAssessmentForm />;
}
