import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { IMMIGRATION_PROGRAMS } from "@/data/immigrationPrograms";
import ImmigrationProgramPage from "@/components/ImmigrationProgramPage";

const PROGRAM_SLUG = "australian-study-visa";
const program = IMMIGRATION_PROGRAMS[PROGRAM_SLUG];

export const metadata: Metadata = {
  title: program?.metaTitle || "Australia Student Visa Subclass 500 Guide 2026",
  description: program?.metaDescription || "Complete guide to Australian Student Visa Subclass 500.",
  keywords: program?.keywords || ["australian student visa", "subclass 500 australia"],
  alternates: {
    canonical: `/${PROGRAM_SLUG}`,
  },
  openGraph: {
    title: program?.metaTitle || "Australia Student Visa Subclass 500 Guide 2026",
    description: program?.metaDescription || "Complete guide to Australian Student Visa Subclass 500.",
    url: `https://suncoreimmigration.com/${PROGRAM_SLUG}`,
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

export default function AustralianStudyVisaPage() {
  if (!program) notFound();
  return <ImmigrationProgramPage program={program} />;
}
