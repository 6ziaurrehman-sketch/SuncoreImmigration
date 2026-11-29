import React from "react";
import Image from "next/image";

export default function AbroadBanner() {
  return (
    <section className="suncore-s suncore-alt" id="abroad">
      <div className="suncore-w">
        <div className="suncore-abroad suncore-rv">
          <div>
            <span className="suncore-ey" style={{ color: "#ffd0d4" }}>
              New for people already in Canada
            </span>
            <h2>Want to Secure an International Licence for Your Occupation?</h2>
            <p className="mb-6">
              Doctors, nurses, pharmacists, lawyers, engineers and teachers must be
              licensed to practise. We help you choose a program abroad that keeps
              your Canadian licence path open.
            </p>
            <a href="#abroad" className="suncore-btn inline-block">
              Support from Start to Finish &rarr;
            </a>
          </div>
          <div className="suncore-abroad-graphic flex items-center justify-center gap-2" aria-hidden="true">
            <span className="text-4xl">🌍</span>
            <span className="text-3xl text-white/80">➜</span>
            <Image
              src="/images/flag.png"
              alt="Canada Flag"
              width={64}
              height={64}
              className="object-contain drop-shadow-lg"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
