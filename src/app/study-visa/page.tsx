import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { IMMIGRATION_PROGRAMS } from "@/data/immigrationPrograms";
import ImmigrationProgramPage from "@/components/ImmigrationProgramPage";

const PROGRAM_SLUG = "study-visa";
const program = IMMIGRATION_PROGRAMS[PROGRAM_SLUG] || IMMIGRATION_PROGRAMS["study-in-canada"];

export const metadata: Metadata = {
  title: program?.metaTitle || "Canada Study Visa & PGWP Guide 2026",
  description: program?.metaDescription || "Study in Canada with Suncore Immigration.",
  keywords: program?.keywords || ["study visa canada", "study in canada"],
  alternates: {
    canonical: "/study-in-canada",
  },
  openGraph: {
    title: program?.metaTitle || "Canada Study Visa & PGWP Guide 2026",
    description: program?.metaDescription || "Study in Canada with Suncore Immigration.",
    url: "https://suncoreimmigration.com/study-in-canada",
    siteName: "Suncore Immigration Solutions",
    locale: "en_US",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: program?.metaTitle || "Canada Study Visa & PGWP Guide 2026",
    description: program?.metaDescription || "Study in Canada with Suncore Immigration.",
  },
};

export default function StudyVisaAliasPage() {
  if (!program) notFound();
  return <ImmigrationProgramPage program={program} />;
}
