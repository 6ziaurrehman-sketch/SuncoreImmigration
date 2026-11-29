import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { IMMIGRATION_PROGRAMS } from "@/data/immigrationPrograms";
import ImmigrationProgramPage from "@/components/ImmigrationProgramPage";

const PROGRAM_SLUG = "rural-and-northern-immigration-program";
const program = IMMIGRATION_PROGRAMS[PROGRAM_SLUG];

export const metadata: Metadata = {
  title: program.metaTitle,
  description: program.metaDescription,
  keywords: program.keywords,
  alternates: {
    canonical: `/${PROGRAM_SLUG}`,
  },
  openGraph: {
    title: program.metaTitle,
    description: program.metaDescription,
    url: `https://suncoreimmigration.com/${PROGRAM_SLUG}`,
    siteName: "Suncore Immigration Solutions",
    locale: "en_US",
    type: "article",
  },
  twitter: {
    card: "summary_large_image",
    title: program.metaTitle,
    description: program.metaDescription,
  },
};

export default function RuralAndNorthernImmigrationProgramPage() {
  if (!program) notFound();
  return <ImmigrationProgramPage program={program} />;
}
