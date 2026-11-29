import type { Metadata } from "next";
import ContactView from "@/components/views/ContactView";

export const metadata: Metadata = {
  title: "Contact Us | Suncore Immigration Solutions",
  description:
    "Get in touch with Suncore Immigration Solutions. Calgary, Alberta and Lahore offices. We reply within one business day.",
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  return <ContactView isActive={true} />;
}
