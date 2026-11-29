import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { IMMIGRATION_PROGRAMS } from "@/data/immigrationPrograms";
import ImmigrationProgramPage from "@/components/ImmigrationProgramPage";

const PROGRAM_SLUG = "study-in-canada";
const program = IMMIGRATION_PROGRAMS[PROGRAM_SLUG];

export const metadata: Metadata = {
  title: program?.metaTitle || "Canada Study Visa & PGWP Guide 2026",
  description: program?.metaDescription || "Study in Canada with Suncore Immigration.",
  keywords: program?.keywords || ["study in canada", "canada study visa"],
  alternates: {
    canonical: `/${PROGRAM_SLUG}`,
  },
  openGraph: {
    title: program?.metaTitle || "Canada Study Visa & PGWP Guide 2026",
    description: program?.metaDescription || "Study in Canada with Suncore Immigration.",
    url: `https://suncoreimmigration.com/${PROGRAM_SLUG}`,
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

export default function StudyInCanadaPage() {
  if (!program) notFound();
  return <ImmigrationProgramPage program={program} />;
}
