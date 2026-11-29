import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { IMMIGRATION_PROGRAMS } from "@/data/immigrationPrograms";
import ImmigrationProgramPage from "@/components/ImmigrationProgramPage";

const PROGRAM_SLUG = "refugee-and-asylum";
const program = IMMIGRATION_PROGRAMS[PROGRAM_SLUG];

export const metadata: Metadata = {
  title: program?.metaTitle || "Canada Asylum & Refugee Claims Guide 2026",
  description: program?.metaDescription || "Complete guide to Canadian Asylum and Refugee protection.",
  keywords: program?.keywords || ["canada asylum claim", "canada refugee protection"],
  alternates: {
    canonical: `/${PROGRAM_SLUG}`,
  },
  openGraph: {
    title: program?.metaTitle || "Canada Asylum & Refugee Claims Guide 2026",
    description: program?.metaDescription || "Complete guide to Canadian Asylum and Refugee protection.",
    url: `https://suncoreimmigration.com/${PROGRAM_SLUG}`,
    siteName: "Suncore Immigration Solutions",
    locale: "en_US",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: program?.metaTitle || "Canada Asylum & Refugee Claims Guide 2026",
    description: program?.metaDescription || "Complete guide to Canadian Asylum and Refugee protection.",
  },
};

export default function RefugeeAndAsylumPage() {
  if (!program) notFound();
  return <ImmigrationProgramPage program={program} />;
}
