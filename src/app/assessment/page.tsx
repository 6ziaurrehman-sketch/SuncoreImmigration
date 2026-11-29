import type { Metadata } from "next";
import FreeAssessmentView from "@/components/views/FreeAssessmentView";

export const metadata: Metadata = {
  title: "Free Canada Immigration Assessment | Suncore Immigration Solutions",
  description:
    "Free Canadian immigration evaluation by authorized Toronto and Calgary RCIC consultants. Assess your profile for Skilled Worker, Business, Study, Visitor, and Family streams.",
  alternates: {
    canonical: "/free-assessment",
  },
};

export default function AssessmentRedirectPage() {
  return <FreeAssessmentView initialCategory="skilled-worker" />;
}