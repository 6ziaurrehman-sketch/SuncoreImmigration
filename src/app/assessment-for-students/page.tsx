import type { Metadata } from "next";
import StudentAssessmentForm from "@/components/forms/StudentAssessmentForm";

export const metadata: Metadata = {
  title: "Assessment Form for Study Permit | Suncore Immigration Solutions",
  description:
    "Complete the Assessment Form for Study Permit. Evaluated by our authorized Canadian educational and immigration consultants for DLI admissions, SDS Canada, PGWP, and international study visas.",
  alternates: {
    canonical: "/students",
  },
};

export default function AssessmentForStudentsPage() {
  return <StudentAssessmentForm />;
}
