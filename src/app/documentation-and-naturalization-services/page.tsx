import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { IMMIGRATION_PROGRAMS } from "@/data/immigrationPrograms";
import ImmigrationProgramPage from "@/components/ImmigrationProgramPage";

const PROGRAM_SLUG = "documentation-and-naturalization-services";
const program = IMMIGRATION_PROGRAMS[PROGRAM_SLUG];

export const metadata: Metadata = {
  title: program?.metaTitle || "Canada Documentation & Naturalization Services 2026",
  description: program?.metaDescription || "Complete Canadian documentation, citizenship, and naturalization services.",
  keywords: program?.keywords || ["canadian citizenship application", "naturalization canada", "gcms notes"],
  alternates: {
    canonical: `/${PROGRAM_SLUG}`,
  },
  openGraph: {
    title: program?.metaTitle || "Canada Documentation & Naturalization Services 2026",
    description: program?.metaDescription || "Complete Canadian documentation, citizenship, and naturalization services.",
    url: `https://suncoreimmigration.com/${PROGRAM_SLUG}`,
    siteName: "Suncore Immigration Solutions",
    locale: "en_US",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: program?.metaTitle || "Canada Documentation & Naturalization Services 2026",
    description: program?.metaDescription || "Complete Canadian documentation, citizenship, and naturalization services.",
  },
};

export default function DocumentationAndNaturalizationPage() {
  if (!program) notFound();
  return <ImmigrationProgramPage program={program} />;
}
