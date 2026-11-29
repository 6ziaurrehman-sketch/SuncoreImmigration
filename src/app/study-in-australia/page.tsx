import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { IMMIGRATION_PROGRAMS } from "@/data/immigrationPrograms";
import ImmigrationProgramPage from "@/components/ImmigrationProgramPage";

const PROGRAM_SLUG = "study-in-australia";
const program = IMMIGRATION_PROGRAMS[PROGRAM_SLUG] || IMMIGRATION_PROGRAMS["australian-study-visa"];

export const metadata: Metadata = {
  title: program?.metaTitle || "Australia Student Visa Subclass 500 Guide 2026",
  description: program?.metaDescription || "Complete guide to Australian Student Visa Subclass 500.",
  keywords: program?.keywords || ["study in australia", "australian student visa"],
  alternates: {
    canonical: "/australian-study-visa",
  },
  openGraph: {
    title: program?.metaTitle || "Australia Student Visa Subclass 500 Guide 2026",
    description: program?.metaDescription || "Complete guide to Australian Student Visa Subclass 500.",
    url: "https://suncoreimmigration.com/australian-study-visa",
    siteName: "Suncore Immigration Solutions",
    locale: "en_US",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: program?.metaTitle || "Australia Student Visa Subclass 500 Guide 2026",
    description: program?.metaDescription || "Complete guide to Australian Student Visa Subclass 500.",
  },
};

export default function StudyInAustraliaAliasPage() {
  if (!program) notFound();
  return <ImmigrationProgramPage program={program} />;
}
