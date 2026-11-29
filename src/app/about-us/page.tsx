import type { Metadata } from "next";
import AboutView from "@/components/views/AboutView";

export const metadata: Metadata = {
  title: "About Suncore Immigration | Bringing the World To You | RCIC Arisha Azib",
  description:
    "Learn about Suncore Immigration Solutions based in Calgary, Canada. Licensed Canadian immigration consultancy (RCIC R531818) serving clients worldwide across Canada, Australia, Europe & USA.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About Suncore Immigration | Bringing the World To You",
    description:
      "Learn about Suncore Immigration Solutions based in Calgary, Canada. Licensed Canadian immigration consultancy (RCIC R531818).",
    url: "https://suncoreimmigration.com/about",
    siteName: "Suncore Immigration Solutions",
    locale: "en_US",
    type: "website",
  },
};

export default function AboutUsPage() {
  return <AboutView isActive={true} />;
}
