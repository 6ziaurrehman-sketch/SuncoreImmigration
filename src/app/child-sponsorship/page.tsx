import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { IMMIGRATION_PROGRAMS } from "@/data/immigrationPrograms";
import ImmigrationProgramPage from "@/components/ImmigrationProgramPage";

const PROGRAM_SLUG = "child-sponsorship";
const program = IMMIGRATION_PROGRAMS[PROGRAM_SLUG];

export const metadata: Metadata = {
  title: program?.metaTitle || "Canada Child & Adopted Child Sponsorship 2026",
  description: program?.metaDescription || "Sponsor your biological or adopted child for Canadian Permanent Residence.",
  keywords: program?.keywords || ["child sponsorship canada", "sponsor adopted child canada"],
  alternates: {
    canonical: `/${PROGRAM_SLUG}`,
  },
  openGraph: {
    title: program?.metaTitle || "Canada Child & Adopted Child Sponsorship 2026",
    description: program?.metaDescription || "Sponsor your biological or adopted child for Canadian Permanent Residence.",
    url: `https://suncoreimmigration.com/${PROGRAM_SLUG}`,
    siteName: "Suncore Immigration Solutions",
    locale: "en_US",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: program?.metaTitle || "Canada Child & Adopted Child Sponsorship 2026",
    description: program?.metaDescription || "Sponsor your biological or adopted child for Canadian Permanent Residence.",
  },
};

export default function ChildSponsorshipPage() {
  if (!program) notFound();
  return <ImmigrationProgramPage program={program} />;
}
