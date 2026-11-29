import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import StickySocialBar from "@/components/StickySocialBar";
import ScrollReveal from "@/components/ScrollReveal";
import JsonLd from "@/components/JsonLd";
import NavigationSync from "@/components/NavigationSync";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-plus-jakarta-sans",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#1c2230",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://suncoreimmigration.com"),
  title: {
    default: "Suncore Immigration Solutions | Asia to Canada, Done Right",
    template: "%s | Suncore Immigration Solutions",
  },
  description:
    "Study, work, settle or sponsor your family. One licensed RCIC team guides Asia's ambitious families through every step of the Canadian immigration journey.",
  keywords: [
    "Canadian immigration",
    "RCIC consultant",
    "Study in Canada",
    "Work permit Canada",
    "Express Entry",
    "Provincial Nominee Program",
    "Canada immigration Pakistan",
    "Canada immigration India",
    "Spousal sponsorship Canada",
    "Canadian citizenship",
  ],
  authors: [{ name: "Suncore Immigration Solutions" }],
  creator: "Suncore Immigration Solutions",
  publisher: "Suncore Immigration Solutions",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Suncore Immigration Solutions | Asia to Canada, Done Right",
    description:
      "Study, work, settle or sponsor your family. One licensed RCIC team guides Asia's ambitious families through every step of the Canadian immigration journey.",
    url: "https://suncoreimmigration.com",
    siteName: "Suncore Immigration Solutions",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/assets/logo.png",
        width: 1200,
        height: 630,
        alt: "Suncore Immigration Solutions Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Suncore Immigration Solutions | Asia to Canada, Done Right",
    description:
      "Study, work, settle or sponsor your family. One licensed RCIC team guides Asia's ambitious families through every step of the Canadian journey.",
    images: ["/assets/logo.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/assets/logo.png",
    apple: "/assets/logo.png",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={plusJakartaSans.variable}>
      <head>
        <link rel="preconnect" href="https://rdeiakvbwxuktdbhusqc.supabase.co" />
        <link rel="dns-prefetch" href="https://rdeiakvbwxuktdbhusqc.supabase.co" />
        <JsonLd />
      </head>
      <body className="antialiased selection:bg-red-600 selection:text-white">
        <NavigationSync />
        <Header />
        <main>{children}</main>
        <Footer />
        <FloatingWhatsApp />
        <StickySocialBar />
        <ScrollReveal />
      </body>
    </html>
  );
}
