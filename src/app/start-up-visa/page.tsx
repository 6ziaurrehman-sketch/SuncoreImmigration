import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { IMMIGRATION_PROGRAMS } from "@/data/immigrationPrograms";
import ImmigrationProgramPage from "@/components/ImmigrationProgramPage";

const PROGRAM_SLUG = "start-up-visa";
const program = IMMIGRATION_PROGRAMS[PROGRAM_SLUG];

export const metadata: Metadata = {
  title: program?.metaTitle || "Canada Start-Up Visa Program 2026",
  description: program?.metaDescription || "Launch your innovative business in Canada.",
  keywords: program?.keywords || ["start-up visa canada"],
  alternates: {
    canonical: `/${PROGRAM_SLUG}`,
  },
  openGraph: {
    title: program?.metaTitle || "Canada Start-Up Visa Program 2026",
    description: program?.metaDescription || "Launch your innovative business in Canada.",
    url: `https://suncoreimmigration.com/${PROGRAM_SLUG}`,
    siteName: "Suncore Immigration Solutions",
    locale: "en_US",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: program?.metaTitle || "Canada Start-Up Visa Program 2026",
    description: program?.metaDescription || "Launch your innovative business in Canada.",
  },
};

export default function StartUpVisaPage() {
  if (!program) notFound();
  return <ImmigrationProgramPage program={program} />;
}
