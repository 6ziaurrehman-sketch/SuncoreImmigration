import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { IMMIGRATION_PROGRAMS } from "@/data/immigrationPrograms";
import ImmigrationProgramPage from "@/components/ImmigrationProgramPage";

const PROGRAM_SLUG = "parents-and-grandparents-sponsorship";
const program = IMMIGRATION_PROGRAMS[PROGRAM_SLUG];

export const metadata: Metadata = {
  title: program?.metaTitle || "Canada Parents & Grandparents Sponsorship (PGP) 2026",
  description: program?.metaDescription || "Sponsor your parents and grandparents for Canadian Permanent Residence.",
  keywords: program?.keywords || ["parents and grandparents sponsorship canada", "pgp canada"],
  alternates: {
    canonical: `/${PROGRAM_SLUG}`,
  },
  openGraph: {
    title: program?.metaTitle || "Canada Parents & Grandparents Sponsorship (PGP) 2026",
    description: program?.metaDescription || "Sponsor your parents and grandparents for Canadian Permanent Residence.",
    url: `https://suncoreimmigration.com/${PROGRAM_SLUG}`,
    siteName: "Suncore Immigration Solutions",
    locale: "en_US",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: program?.metaTitle || "Canada Parents & Grandparents Sponsorship (PGP) 2026",
    description: program?.metaDescription || "Sponsor your parents and grandparents for Canadian Permanent Residence.",
  },
};

export default function ParentsAndGrandparentsPage() {
  if (!program) notFound();
  return <ImmigrationProgramPage program={program} />;
}
