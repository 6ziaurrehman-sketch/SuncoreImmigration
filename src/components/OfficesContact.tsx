"use client";

import React from "react";
import Image from "next/image";
import { OFFICES } from "@/data/offices";

export default function OfficesContact() {
  return (
    <section className="suncore-s suncore-alt" id="offices" style={{ padding: "48px 0" }}>
      <div className="suncore-w">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))",
            gap: "24px",
          }}
        >
          {OFFICES.map((office) => {
            const hasMap = Boolean(office.mapLink && office.mapEmbedUrl);

            if (hasMap) {
              return (
                <div
                  key={office.id}
                  onClick={() => {
                    if (office.mapLink) {
                      window.open(office.mapLink, "_blank", "noopener,noreferrer");
                    }
                  }}
                  className="group relative bg-white border border-[#e8e2df] hover:border-red-400/90 rounded-2xl p-6 transition-all duration-300 hover:shadow-[0_16px_36px_rgba(200,16,46,0.12)] hover:-translate-y-1.5 cursor-pointer flex flex-col justify-between overflow-hidden"
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if ((e.key === "Enter" || e.key === " ") && office.mapLink) {
                      window.open(office.mapLink, "_blank", "noopener,noreferrer");
                    }
                  }}
                  aria-label={`View ${office.badgeText} on Google Maps`}
                >
                  {/* Subtle top indicator bar */}
                  <div className="absolute top-0 left-0 right-0 h-1 bg-transparent group-hover:bg-gradient-to-r group-hover:from-[var(--red)] group-hover:to-red-500 transition-all duration-300" />

                  <div>
                    {/* Header: Title + Map Badge */}
                    <div className="flex items-center justify-between gap-2 mb-2.5">
                      <b className="text-[1.1rem] text-[#1c2230] flex items-center gap-2 group-hover:text-[var(--red)] transition-colors">
                        {office.flagIcon ? (
                          <Image
                            src={office.flagIcon}
                            alt="Flag"
                            width={22}
                            height={22}
                            className="object-contain"
                          />
                        ) : null}
                        <span>{office.badgeText}</span>
                      </b>

                      <span className="inline-flex items-center gap-1 text-[11px] font-extrabold uppercase tracking-wider text-[var(--red)] bg-red-50 border border-red-200/80 px-2.5 py-1 rounded-full group-hover:bg-[var(--red)] group-hover:text-white transition-all duration-200 shadow-xs">
                        <span>Map</span>
                        <span className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform">↗</span>
                      </span>
                    </div>

                    {/* Address with Map Pin */}
                    <p className="text-[#5d6573] m-0 mb-2.5 text-[0.95rem] flex items-start gap-2 leading-snug group-hover:text-slate-800 transition-colors">
                      {office.hasMapPin && (
                        <Image
                          src="/images/map.png"
                          alt="Location Pin"
                          width={18}
                          height={18}
                          className="object-contain flex-shrink-0 mt-0.5 group-hover:scale-110 transition-transform"
                        />
                      )}
                      <span>{office.addressText}</span>
                    </p>

                    {/* Expandable Map Preview on Hover */}
                    <div className="overflow-hidden transition-all duration-500 ease-in-out max-h-0 opacity-0 group-hover:max-h-56 group-hover:opacity-100 group-hover:mt-3.5 group-hover:mb-3 rounded-xl border border-red-200/90 shadow-sm relative bg-slate-100">
                      {office.mapEmbedUrl && (
                        <iframe
                          title={`${office.badgeText} Map Preview`}
                          src={office.mapEmbedUrl}
                          className="w-full h-44 rounded-xl border-0 pointer-events-none"
                          loading="lazy"
                        />
                      )}

                      {/* Click overlay pill */}
                      <div className="absolute bottom-2.5 right-2.5 bg-white/95 backdrop-blur-sm text-[var(--red)] text-xs font-black px-3 py-1.5 rounded-lg shadow-md border border-red-200 flex items-center gap-1.5 group-hover:scale-105 transition-transform">
                        <span>Open Google Maps</span>
                        <span className="text-sm">↗</span>
                      </div>
                    </div>
                  </div>

                  {/* Contact Link */}
                  <div className="pt-3 mt-1 border-t border-slate-100 flex items-center justify-between">
                    <a
                      href={office.tel}
                      onClick={(e) => {
                        e.stopPropagation(); // Clicking phone triggers dialer, not map navigation
                      }}
                      className="text-[#d80621] font-bold no-underline inline-flex items-center gap-2 hover:underline text-sm sm:text-base"
                    >
                      {office.type === "phone" ? (
                        <Image
                          src="/images/phone.png"
                          alt="Phone"
                          width={16}
                          height={16}
                          className="object-contain"
                        />
                      ) : (
                        <Image
                          src="/images/email.png"
                          alt="Email"
                          width={16}
                          height={16}
                          className="object-contain"
                        />
                      )}
                      <span>{office.phoneValue}</span>
                    </a>
                  </div>
                </div>
              );
            }

            // Standard card for direct assistance / email
            return (
              <div
                key={office.id}
                className="bg-white border border-[#e8e2df] hover:border-slate-300 rounded-2xl p-6 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 flex flex-col justify-between"
              >
                <div>
                  <b
                    style={{
                      fontSize: "1.1rem",
                      color: "#1c2230",
                      display: "flex",
                      alignItems: "center",
                      gap: "8px",
                      marginBottom: "8px",
                    }}
                  >
                    {office.flagIcon ? (
                      <Image
                        src={office.flagIcon}
                        alt="Flag"
                        width={22}
                        height={22}
                        className="object-contain"
                      />
                    ) : null}
                    <span>{office.badgeText}</span>
                  </b>
                  <p
                    style={{
                      color: "#5d6573",
                      margin: "0 0 10px",
                      fontSize: "0.95rem",
                      display: "flex",
                      alignItems: "flex-start",
                      gap: "8px",
                    }}
                  >
                    {office.hasMapPin && (
                      <Image
                        src="/images/map.png"
                        alt="Location Pin"
                        width={18}
                        height={18}
                        className="object-contain flex-shrink-0 mt-0.5"
                      />
                    )}
                    <span>{office.addressText}</span>
                  </p>
                </div>

                <div className="pt-3 mt-1 border-t border-slate-100">
                  <a
                    href={office.tel}
                    style={{
                      color: "#d80621",
                      fontWeight: 700,
                      textDecoration: "none",
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "8px",
                    }}
                  >
                    {office.type === "phone" ? (
                      <Image
                        src="/images/phone.png"
                        alt="Phone"
                        width={16}
                        height={16}
                        className="object-contain"
                      />
                    ) : (
                      <Image
                        src="/images/email.png"
                        alt="Email"
                        width={16}
                        height={16}
                        className="object-contain"
                      />
                    )}
                    <span>{office.phoneValue}</span>
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
