import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { IMMIGRATION_PROGRAMS } from "@/data/immigrationPrograms";
import ImmigrationProgramPage from "@/components/ImmigrationProgramPage";

const PROGRAM_SLUG = "provisional-program";
const program = IMMIGRATION_PROGRAMS[PROGRAM_SLUG] || IMMIGRATION_PROGRAMS["provincial-business-program"];

export const metadata: Metadata = {
  title: program?.metaTitle || "Canada Provincial Business Program & Self-Employed Visa",
  description: program?.metaDescription || "Immigrate through Canadian Provincial Business Programs.",
  keywords: program?.keywords || ["provincial business program canada", "provisional program canada"],
  alternates: {
    canonical: "/provincial-business-program",
  },
  openGraph: {
    title: program?.metaTitle || "Canada Provincial Business Program & Self-Employed Visa",
    description: program?.metaDescription || "Immigrate through Canadian Provincial Business Programs.",
    url: "https://suncoreimmigration.com/provincial-business-program",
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

export default function ProvisionalProgramPage() {
  if (!program) notFound();
  return <ImmigrationProgramPage program={program} />;
}
