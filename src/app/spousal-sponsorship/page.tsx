import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { IMMIGRATION_PROGRAMS } from "@/data/immigrationPrograms";
import ImmigrationProgramPage from "@/components/ImmigrationProgramPage";

const PROGRAM_SLUG = "spousal-sponsorship";
const program = IMMIGRATION_PROGRAMS[PROGRAM_SLUG];

export const metadata: Metadata = {
  title: program?.metaTitle || "Canada Spousal Sponsorship Guide 2026",
  description: program?.metaDescription || "Sponsor your spouse, common-law, or conjugal partner for Canadian PR.",
  keywords: program?.keywords || ["spousal sponsorship canada", "sponsor spouse canada"],
  alternates: {
    canonical: `/${PROGRAM_SLUG}`,
  },
  openGraph: {
    title: program?.metaTitle || "Canada Spousal Sponsorship Guide 2026",
    description: program?.metaDescription || "Sponsor your spouse, common-law, or conjugal partner for Canadian PR.",
    url: `https://suncoreimmigration.com/${PROGRAM_SLUG}`,
    siteName: "Suncore Immigration Solutions",
    locale: "en_US",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: program?.metaTitle || "Canada Spousal Sponsorship Guide 2026",
    description: program?.metaDescription || "Sponsor your spouse, common-law, or conjugal partner for Canadian PR.",
  },
};

export default function SpousalSponsorshipPage() {
  if (!program) notFound();
  return <ImmigrationProgramPage program={program} />;
}
