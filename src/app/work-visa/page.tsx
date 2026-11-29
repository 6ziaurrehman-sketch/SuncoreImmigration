import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { IMMIGRATION_PROGRAMS } from "@/data/immigrationPrograms";
import ImmigrationProgramPage from "@/components/ImmigrationProgramPage";

const PROGRAM_SLUG = "work-visa";
const program = IMMIGRATION_PROGRAMS[PROGRAM_SLUG];

export const metadata: Metadata = {
  title: program?.metaTitle || "Canada Work Visa Guide 2026 | TFWP, LMIA & Exemptions",
  description: program?.metaDescription || "Complete guide to Canadian Work Visas by Suncore Immigration.",
  keywords: program?.keywords || ["canada work visa", "tfwp canada", "lmia canada"],
  alternates: {
    canonical: `/${PROGRAM_SLUG}`,
  },
  openGraph: {
    title: program?.metaTitle || "Canada Work Visa Guide 2026 | TFWP, LMIA & Exemptions",
    description: program?.metaDescription || "Complete guide to Canadian Work Visas by Suncore Immigration.",
    url: `https://suncoreimmigration.com/${PROGRAM_SLUG}`,
    siteName: "Suncore Immigration Solutions",
    locale: "en_US",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: program?.metaTitle || "Canada Work Visa Guide 2026 | TFWP, LMIA & Exemptions",
    description: program?.metaDescription || "Complete guide to Canadian Work Visas by Suncore Immigration.",
  },
};

export default function WorkVisaPage() {
  if (!program) notFound();
  return <ImmigrationProgramPage program={program} />;
}
