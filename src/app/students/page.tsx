import type { Metadata } from "next";
import StudentAssessmentForm from "@/components/forms/StudentAssessmentForm";

export const metadata: Metadata = {
  title: "Assessment Form for Study Permit | Suncore Immigration Solutions",
  description:
    "Complete the Assessment Form for Study Permit. Evaluated by our authorized Canadian educational and immigration consultants for DLI admissions, SDS Canada, PGWP, and international study visas in Canada, USA, UK, and Australia.",
  alternates: {
    canonical: "/students",
  },
  openGraph: {
    title: "Assessment Form for Study Permit | Suncore Immigration Solutions",
    description:
      "Preliminary profile assessment for international students seeking study permits, DLI university admissions, and SDS visa processing.",
    url: "https://suncoreimmigration.com/students",
    siteName: "Suncore Immigration Solutions",
    locale: "en_CA",
    type: "website",
  },
};

export default function StudentAssessmentPage() {
  return <StudentAssessmentForm />;
}
