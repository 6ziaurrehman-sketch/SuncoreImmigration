import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { IMMIGRATION_PROGRAMS } from "@/data/immigrationPrograms";
import ImmigrationProgramPage from "@/components/ImmigrationProgramPage";

const PROGRAM_SLUG = "visitor-visa";
const program = IMMIGRATION_PROGRAMS[PROGRAM_SLUG];

export const metadata: Metadata = {
  title: program?.metaTitle || "Canada Visitor Visa & Super Visa Guide 2026",
  description: program?.metaDescription || "Complete guide to Canadian Visitor Visas and Super Visas.",
  keywords: program?.keywords || ["canada visitor visa", "super visa canada"],
  alternates: {
    canonical: `/${PROGRAM_SLUG}`,
  },
  openGraph: {
    title: program?.metaTitle || "Canada Visitor Visa & Super Visa Guide 2026",
    description: program?.metaDescription || "Complete guide to Canadian Visitor Visas and Super Visas.",
    url: `https://suncoreimmigration.com/${PROGRAM_SLUG}`,
    siteName: "Suncore Immigration Solutions",
    locale: "en_US",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: program?.metaTitle || "Canada Visitor Visa & Super Visa Guide 2026",
    description: program?.metaDescription || "Complete guide to Canadian Visitor Visas and Super Visas.",
  },
};

export default function VisitorVisaPage() {
  if (!program) notFound();
  return <ImmigrationProgramPage program={program} />;
}
