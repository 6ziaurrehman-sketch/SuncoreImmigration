import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { IMMIGRATION_PROGRAMS } from "@/data/immigrationPrograms";
import ImmigrationProgramPage from "@/components/ImmigrationProgramPage";

const PROGRAM_SLUG = "study-in-europe";
const program = IMMIGRATION_PROGRAMS[PROGRAM_SLUG];

export const metadata: Metadata = {
  title: program?.metaTitle || "Study in Europe 2026 | European Admissions & Work Visas",
  description: program?.metaDescription || "Study in Europe with Suncore Immigration Solutions.",
  keywords: program?.keywords || ["study in europe", "europe student visa"],
  alternates: {
    canonical: `/${PROGRAM_SLUG}`,
  },
  openGraph: {
    title: program?.metaTitle || "Study in Europe 2026 | European Admissions & Work Visas",
    description: program?.metaDescription || "Study in Europe with Suncore Immigration Solutions.",
    url: `https://suncoreimmigration.com/${PROGRAM_SLUG}`,
    siteName: "Suncore Immigration Solutions",
    locale: "en_US",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: program?.metaTitle || "Study in Europe 2026 | European Admissions & Work Visas",
    description: program?.metaDescription || "Study in Europe with Suncore Immigration Solutions.",
  },
};

export default function StudyInEuropePage() {
  if (!program) notFound();
  return <ImmigrationProgramPage program={program} />;
}
