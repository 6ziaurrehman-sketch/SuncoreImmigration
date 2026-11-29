import type { Metadata } from "next";
import FreeAssessmentView from "@/components/views/FreeAssessmentView";

export const metadata: Metadata = {
  title: "Free Canada Immigration Assessment | Suncore Immigration Solutions",
  description:
    "Get your free Canada immigration assessment from our authorized citizenship and immigration experts in Toronto and Calgary. Skilled worker, business, study permit, visitor visa, and family sponsorship evaluation.",
  alternates: {
    canonical: "/free-assessment",
  },
  openGraph: {
    title: "Free Canada Immigration Assessment | Suncore Immigration Solutions",
    description:
      "Choose from Skilled Worker, Business, Student, Visitor Visa, or Family Sponsorship for a free assessment by licensed RCIC consultants.",
    url: "https://suncoreimmigration.com/free-assessment",
    siteName: "Suncore Immigration Solutions",
    locale: "en_CA",
    type: "website",
  },
};

export default function FreeAssessmentPage() {
  return <FreeAssessmentView initialCategory="skilled-worker" />;
}