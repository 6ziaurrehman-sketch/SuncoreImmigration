import type { Metadata } from "next";
import SkilledWorkerAssessmentForm from "@/components/forms/SkilledWorkerAssessmentForm";

export const metadata: Metadata = {
  title: "Preliminary Assessment Form for Skilled Workers | Suncore Immigration Solutions",
  description:
    "Complete the Preliminary Assessment Form for Skilled Workers. Evaluated by our authorized citizenship and immigration consultants in Toronto and Calgary for Express Entry (FSW, CEC) and Provincial Nominee Programs (PNP).",
  alternates: {
    canonical: "/assessment-for-skilled-workers",
  },
  openGraph: {
    title: "Preliminary Assessment Form for Skilled Workers | Suncore Immigration Solutions",
    description:
      "Comprehensive profile assessment for Canadian Federal Skilled Worker (Express Entry) and Provincial Nominee Programs (PNP).",
    url: "https://suncoreimmigration.com/assessment-for-skilled-workers",
    siteName: "Suncore Immigration Solutions",
    locale: "en_CA",
    type: "website",
  },
};

export default function SkilledWorkerAssessmentPage() {
  return <SkilledWorkerAssessmentForm />;
}