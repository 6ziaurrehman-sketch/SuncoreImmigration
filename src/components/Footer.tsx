"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";

interface FooterProps {
  onNavigate?: (view: string) => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  const handleNav = (view: string) => (e: React.MouseEvent) => {
    if (onNavigate) {
      e.preventDefault();
      onNavigate(view);
    }
  };

  return (
    <footer className="bg-[#14181f] text-[#b6bdca] border-t border-gray-800 pt-16 pb-12 mt-12 text-[0.92rem]">
      <div className="suncore-w">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12 pb-12 border-b border-gray-700/60">
          {/* Column 1: About */}
          <div>
            <h3 className="text-white text-base font-bold mb-4 tracking-tight">About</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/about-us" className="hover:text-white transition-colors">
                  About Suncore
                </Link>
              </li>
              <li>
                <Link href="/#about" className="hover:text-white transition-colors">
                  RCIC Credentials & Legal Team
                </Link>
              </li>
              <li>
                <Link href="/book-a-consultation" className="hover:text-white transition-colors">
                  Book a Consultation
                </Link>
              </li>
              <li>
                <Link href="/free-assessment" className="hover:text-white transition-colors">
                  Free Assessment
                </Link>
              </li>
              <li>
                <Link href="/news" className="hover:text-white transition-colors">
                  Latest News
                </Link>
              </li>
              <li>
                <Link href="/blogs" className="hover:text-white transition-colors">
                  Immigration Blogs
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Contact & Offices
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 2: Key Pathways */}
          <div>
            <h3 className="text-white text-base font-bold mb-4 tracking-tight">Key Pathways</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/permanent-residence" className="hover:text-white transition-colors">
                  Permanent Residence
                </Link>
              </li>
              <li>
                <Link href="/express-entry" className="hover:text-white transition-colors">
                  Express Entry & PNP
                </Link>
              </li>
              <li>
                <Link href="/study-in-canada" className="hover:text-white transition-colors">
                  Study in Canada (SDS)
                </Link>
              </li>
              <li>
                <Link href="/spousal-sponsorship" className="hover:text-white transition-colors">
                  Family & Spousal Sponsorship
                </Link>
              </li>
              <li>
                <Link href="/start-up-visa" className="hover:text-white transition-colors">
                  Start-Up Visa & Business
                </Link>
              </li>
              <li>
                <Link href="/visitor-visa" className="hover:text-white transition-colors">
                  Visitor & Super Visa
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Reach us */}
          <div>
            <h3 className="text-white text-base font-bold mb-4 tracking-tight">Reach us</h3>
            <div className="space-y-3 text-sm">
              <div>
                <a
                  href="tel:+15873062066"
                  className="hover:text-white transition-colors block"
                >
                  +1-587-306-2066
                </a>
              </div>
              <div>
                <a
                  href="tel:03041114480"
                  className="hover:text-white transition-colors block"
                >
                  0304-111-4480
                </a>
              </div>
              <div>
                <a
                  href="https://api.whatsapp.com/send?phone=15873062066"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-green-400 transition-colors block"
                >
                  WhatsApp (+1-587-306-2066)
                </a>
              </div>
              <div>
                <a
                  href="mailto:info@suncoreimmigration.com"
                  className="hover:text-white transition-colors block"
                >
                  info@suncoreimmigration.com
                </a>
              </div>
              <div className="pt-2 text-xs text-gray-400 space-y-1.5 border-t border-gray-800">
                <p>Calgary, Alberta</p>
                <p>Lahore, DHA Phase 6</p>
              </div>
            </div>
          </div>

          {/* Column 4: Follow */}
          <div>
            <h3 className="text-white text-base font-bold mb-4 tracking-tight">Follow</h3>
            <div className="space-y-2.5 text-sm">
              <a
                href="https://www.facebook.com/share/16FS6aXTMw/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors inline-flex items-center gap-2"
              >
                <Image src="/social/facebook.png" alt="Facebook" width={18} height={18} className="object-contain" />
                <span>Facebook</span>
              </a>
              <br />
              <a
                href="https://www.instagram.com/suncore.immigration"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors inline-flex items-center gap-2"
              >
                <Image src="/social/instagram.png" alt="Instagram" width={18} height={18} className="object-contain" />
                <span>Instagram</span>
              </a>
              <br />
              <a
                href="https://ca.linkedin.com/company/suncore-immigration-solutions"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors inline-flex items-center gap-2"
              >
                <Image src="/social/linkedin.png" alt="LinkedIn" width={18} height={18} className="object-contain" />
                <span>LinkedIn</span>
              </a>
              <br />
              <a
                href="https://www.youtube.com/@suncoreimmigrationsolutions"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors inline-flex items-center gap-2"
              >
                <Image src="/social/youtube.png" alt="YouTube" width={18} height={18} className="object-contain" />
                <span>YouTube</span>
              </a>
            </div>
          </div>
        </div>

        {/* Legal Disclaimer & Copyright */}
        <div className="pt-6 text-xs text-gray-400 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p>
            &copy; 2026 Suncore Immigration Solutions. General information only, not
            legal advice. Demo concept for review.
          </p>
          <div className="flex gap-4">
            <Link
              href="/free-assessment"
              className="hover:text-white transition-colors"
            >
              Free Assessment
            </Link>
            <span className="text-gray-600">|</span>
            <Link
              href="/about-us"
              className="hover:text-white transition-colors"
            >
              About Suncore
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
