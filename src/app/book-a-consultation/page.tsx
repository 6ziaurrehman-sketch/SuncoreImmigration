import React from "react";
import type { Metadata } from "next";
import ConsultationBookingView from "@/components/views/ConsultationBookingView";

export const metadata: Metadata = {
  title:
    "Book an Immigration Consultation with a Licensed RCIC | Suncore Immigration",
  description:
    "Schedule an official one-on-one consultation with a licensed, authorized Canadian Citizenship and Immigration Consultant (RCIC). Fast, confidential, and professional case assessments.",
  openGraph: {
    title:
      "Book an Immigration Consultation with a Licensed RCIC | Suncore Immigration",
    description:
      "One-on-one telephone and video strategy sessions with an authorized Canadian immigration consultant.",
    type: "website",
  },
};

export default function BookConsultationPage() {
  return <ConsultationBookingView />;
}
