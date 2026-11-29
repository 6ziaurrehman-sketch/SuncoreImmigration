import React from "react";
import { FAQS } from "@/data/faq";

export default function JsonLd() {
  const schemaOrg = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "LegalService",
        "@id": "https://suncoreimmigration.com/#organization",
        name: "Suncore Immigration Solutions",
        url: "https://suncoreimmigration.com",
        logo: "https://suncoreimmigration.com/assets/logo.png",
        image: "https://suncoreimmigration.com/assets/logo.png",
        description:
          "Licensed Canadian immigration consultants (RCIC). Study, work, settle or sponsor your family from Asia to Canada.",
        telephone: "+1-587-306-2066",
        email: "info@suncoreimmigration.com",
        priceRange: "$$",
        address: [
          {
            "@type": "PostalAddress",
            streetAddress: "Westwinds Crescent NE",
            addressLocality: "Calgary",
            addressRegion: "AB",
            postalCode: "T3N 1L5",
            addressCountry: "CA",
          },
          {
            "@type": "PostalAddress",
            streetAddress: "2nd Floor, 116 MB, DHA Phase 6",
            addressLocality: "Lahore",
            addressCountry: "PK",
          },
        ],
        founder: {
          "@type": "Person",
          name: "Arisha Azib",
          jobTitle: "Regulated Canadian Immigration Consultant (RCIC)",
        },
        areaServed: ["Pakistan", "India", "Bangladesh", "Sri Lanka", "Nepal", "Philippines", "Canada"],
        knowsAbout: [
          "Express Entry",
          "Provincial Nominee Program (PNP)",
          "Canadian Study Permit",
          "Post-Graduation Work Permit (PGWP)",
          "Spousal Sponsorship",
          "Family Sponsorship",
          "Start-up Visa",
        ],
      },
      {
        "@type": "FAQPage",
        "@id": "https://suncoreimmigration.com/#faq",
        mainEntity: FAQS.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: "https://suncoreimmigration.com",
          },
        ],
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaOrg) }}
    />
  );
}
