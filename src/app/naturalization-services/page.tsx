import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { IMMIGRATION_PROGRAMS } from "@/data/immigrationPrograms";
import ImmigrationProgramPage from "@/components/ImmigrationProgramPage";

const PROGRAM_SLUG = "naturalization-services";
const program = IMMIGRATION_PROGRAMS[PROGRAM_SLUG] || IMMIGRATION_PROGRAMS["documentation-and-naturalization-services"];

export const metadata: Metadata = {
  title: program?.metaTitle || "Canada Documentation & Naturalization Services 2026",
  description: program?.metaDescription || "Complete Canadian documentation, citizenship, and naturalization services.",
  keywords: program?.keywords || ["canadian citizenship application", "naturalization canada"],
  alternates: {
    canonical: "/documentation-and-naturalization-services",
  },
  openGraph: {
    title: program?.metaTitle || "Canada Documentation & Naturalization Services 2026",
    description: program?.metaDescription || "Complete Canadian documentation, citizenship, and naturalization services.",
    url: "https://suncoreimmigration.com/documentation-and-naturalization-services",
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

export default function NaturalizationServicesAliasPage() {
  if (!program) notFound();
  return <ImmigrationProgramPage program={program} />;
}
