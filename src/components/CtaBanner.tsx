import React from "react";
import Image from "next/image";

export default function CtaBanner() {
  return (
    <section className="suncore-s" id="assessment" style={{ paddingTop: "20px" }}>
      <div className="suncore-w">
        <div className="suncore-cta suncore-rv">
          <h2>
            Your Canadian story
            <br />
            starts with one message.
          </h2>
          <p>
            Tell us where you are and where you want to be. We reply within one
            business day.
          </p>
          <a
            href="https://api.whatsapp.com/send?phone=15873062066"
            target="_blank"
            rel="noopener noreferrer"
            className="suncore-btn inline-flex items-center gap-2"
          >
            <Image
              src="/images/whatsapp.png"
              alt="WhatsApp"
              width={22}
              height={22}
              className="object-contain"
            />
            <span>Book my free assessment &rarr;</span>
          </a>
        </div>
      </div>
    </section>
  );
}
