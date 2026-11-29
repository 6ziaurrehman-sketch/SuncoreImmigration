import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { IMMIGRATION_PROGRAMS } from "@/data/immigrationPrograms";
import ImmigrationProgramPage from "@/components/ImmigrationProgramPage";

const PROGRAM_SLUG = "provincial-business-program";
const program = IMMIGRATION_PROGRAMS[PROGRAM_SLUG];

export const metadata: Metadata = {
  title: program?.metaTitle || "Canada Provincial Business Program & Self-Employed Visa",
  description: program?.metaDescription || "Immigrate through Canadian Provincial Business Programs.",
  keywords: program?.keywords || ["provincial business program canada"],
  alternates: {
    canonical: `/${PROGRAM_SLUG}`,
  },
  openGraph: {
    title: program?.metaTitle || "Canada Provincial Business Program & Self-Employed Visa",
    description: program?.metaDescription || "Immigrate through Canadian Provincial Business Programs.",
    url: `https://suncoreimmigration.com/${PROGRAM_SLUG}`,
    siteName: "Suncore Immigration Solutions",
    locale: "en_US",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: program?.metaTitle || "Canada Provincial Business Program & Self-Employed Visa",
    description: program?.metaDescription || "Immigrate through Canadian Provincial Business Programs.",
  },
};

export default function ProvincialBusinessProgramPage() {
  if (!program) notFound();
  return <ImmigrationProgramPage program={program} />;
}
