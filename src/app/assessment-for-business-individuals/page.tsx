import type { Metadata } from "next";
import BusinessAssessmentForm from "@/components/forms/BusinessAssessmentForm";

export const metadata: Metadata = {
  title:
    "Assessment Form For Citizenship & Residence by Investment | Suncore Immigration Solutions",
  description:
    "Complete the Assessment Form For Citizenship & Residence by Investment. Evaluated by our authorized Canadian immigration & citizenship consultants for Start-Up Visa, Provincial Entrepreneur, and Global Investor Programs.",
  alternates: {
    canonical: "/assessment-for-business-individuals",
  },
  openGraph: {
    title: "Assessment Form For Citizenship & Residence by Investment | Suncore Immigration",
    description:
      "Confidential preliminary evaluation for business individuals, entrepreneurs, senior managers, and investors seeking Canadian or international residence and citizenship.",
    url: "https://suncoreimmigration.com/assessment-for-business-individuals",
    siteName: "Suncore Immigration Solutions",
    locale: "en_CA",
    type: "website",
  },
};

export default function BusinessAssessmentPage() {
  return <BusinessAssessmentForm />;
}
