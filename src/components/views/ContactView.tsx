"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import CustomSelect from "@/components/ui/CustomSelect";
import { isValidEmail, isValidName, isValidPhone } from "@/lib/validation";

interface ContactViewProps {
  isActive?: boolean;
}

export default function ContactView({ isActive = true }: ContactViewProps) {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    whatsapp: "",
    interest: "Permanent residence",
    country: "Pakistan",
    message: "",
  });

  const validateForm = (): boolean => {
    const err: { [key: string]: string } = {};

    if (!formData.name.trim()) {
      err.name = "Full name is required";
    } else if (!isValidName(formData.name)) {
      err.name = "Please enter a valid full name (letters only, min 2 characters)";
    }

    if (!formData.email.trim()) {
      err.email = "Email address is required";
    } else if (!isValidEmail(formData.email)) {
      err.email = "Please enter a valid email address (e.g. name@domain.com)";
    }

    if (!formData.whatsapp.trim()) {
      err.whatsapp = "WhatsApp / Phone number is required";
    } else if (!isValidPhone(formData.whatsapp)) {
      err.whatsapp = "Please enter a valid phone number (7 to 15 digits)";
    }

    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setLoading(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (!res.ok && !data.success) {
        console.error("Submission response error:", data.error);
      }
      setSubmitted(true);
    } catch (err) {
      console.error("Submission error:", err);
      setSubmitted(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div id="v-contact" className={`v ${isActive ? "on" : ""}`}>
      {/* Header Banner */}
      <section className="bg-gradient-to-b from-[#ffffff] via-[#fff5f5] to-[#fde9ea] py-14 md:py-20 border-b border-[var(--line)]">
        <div className="suncore-w">
          <div className="max-w-3xl">
            {/* Breadcrumb */}
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-2 text-xs md:text-sm text-[var(--mut)] mb-4 font-medium"
            >
              <Link href="/" className="hover:text-[var(--red)] transition-colors">
                Home
              </Link>
              <span>/</span>
              <span className="text-[var(--ink)] font-semibold">Contact Us</span>
            </nav>

            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 border border-red-200/60 shadow-sm text-xs md:text-sm font-bold text-[var(--red)] mb-4">
              <span>🍁</span>
              <span>Fast 1-Business-Day Response</span>
            </div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-[var(--ink)] tracking-tight leading-[1.15] mb-4">
              Get in Touch with <span className="text-[var(--red)]">Our Team</span>
            </h1>
            <p className="text-base sm:text-lg text-[var(--mut)] max-w-2xl leading-relaxed">
              Have questions about Canadian immigration, visas, or need guidance? Reach out to our Calgary or Lahore offices. We reply within one business day.
            </p>
          </div>
        </div>
      </section>

      {/* Main Form & Office Info */}
      <section className="py-12 md:py-16 bg-white">
        <div className="suncore-w">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            {/* Left: Contact Form (7 cols) */}
            <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 md:p-10 border border-slate-200/90 shadow-[0_8px_30px_rgb(0,0,0,0.06)]">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[var(--ink)] !mb-4 md:!mb-5">
                Contact Us Request
              </h2>
              <p className="text-sm text-[var(--mut)] mb-6 md:mb-8 leading-relaxed">
                Have questions or need assistance? Fill out the contact form below and our team will get back to you within one business day.
              </p>

              {submitted ? (
                <div
                  className="p-6 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-950 animate-fade-in"
                  role="status"
                >
                  <div className="flex items-center gap-3 mb-2">
                    <span className="w-8 h-8 rounded-full bg-emerald-500 text-white flex items-center justify-center font-bold text-lg">
                      ✓
                    </span>
                    <h3 className="text-lg font-bold text-emerald-900">
                      Inquiry Received Successfully!
                    </h3>
                  </div>
                  <p className="text-sm text-emerald-800 leading-relaxed mb-4">
                    Thank you, <b>{formData.name || "friend"}</b>. Our licensed RCIC team has received your details and will review your profile. You will receive an initial assessment email and WhatsApp message within one business day.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({
                        name: "",
                        email: "",
                        whatsapp: "",
                        interest: "Permanent residence",
                        country: "Pakistan",
                        message: "",
                      });
                    }}
                    className="text-xs font-bold text-emerald-700 underline hover:text-emerald-900"
                  >
                    Submit another inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase tracking-wider">
                        Full Name <span className="text-[var(--red)]">*</span>
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Sarah Khan"
                        aria-label="Full Name"
                        value={formData.name}
                        onChange={(e) => {
                          setFormData({ ...formData, name: e.target.value });
                          if (errors.name) setErrors({ ...errors, name: "" });
                        }}
                        className={`w-full px-4 py-3 rounded-xl border bg-slate-50/50 text-[var(--ink)] placeholder:text-slate-400 focus:bg-white focus:outline-none transition-all text-sm ${
                          errors.name
                            ? "border-red-500 ring-2 ring-red-200"
                            : "border-slate-200 focus:border-[var(--red)] focus:ring-2 focus:ring-[var(--red)]/20"
                        }`}
                      />
                      {errors.name && (
                        <p className="text-xs text-red-600 mt-1 font-semibold">{errors.name}</p>
                      )}
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase tracking-wider">
                        Email Address <span className="text-[var(--red)]">*</span>
                      </label>
                      <input
                        type="email"
                        placeholder="sarah@example.com"
                        aria-label="Email"
                        value={formData.email}
                        onChange={(e) => {
                          setFormData({ ...formData, email: e.target.value });
                          if (errors.email) setErrors({ ...errors, email: "" });
                        }}
                        className={`w-full px-4 py-3 rounded-xl border bg-slate-50/50 text-[var(--ink)] placeholder:text-slate-400 focus:bg-white focus:outline-none transition-all text-sm ${
                          errors.email
                            ? "border-red-500 ring-2 ring-red-200"
                            : "border-slate-200 focus:border-[var(--red)] focus:ring-2 focus:ring-[var(--red)]/20"
                        }`}
                      />
                      {errors.email && (
                        <p className="text-xs text-red-600 mt-1 font-semibold">{errors.email}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase tracking-wider">
                        WhatsApp / Phone <span className="text-[var(--red)]">*</span>
                      </label>
                      <input
                        type="tel"
                        placeholder="+1 (587) 306-2066"
                        aria-label="WhatsApp"
                        value={formData.whatsapp}
                        onChange={(e) => {
                          setFormData({ ...formData, whatsapp: e.target.value });
                          if (errors.whatsapp) setErrors({ ...errors, whatsapp: "" });
                        }}
                        className={`w-full px-4 py-3 rounded-xl border bg-slate-50/50 text-[var(--ink)] placeholder:text-slate-400 focus:bg-white focus:outline-none transition-all text-sm ${
                          errors.whatsapp
                            ? "border-red-500 ring-2 ring-red-200"
                            : "border-slate-200 focus:border-[var(--red)] focus:ring-2 focus:ring-[var(--red)]/20"
                        }`}
                      />
                      {errors.whatsapp && (
                        <p className="text-xs text-red-600 mt-1 font-semibold">{errors.whatsapp}</p>
                      )}
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase tracking-wider">
                        Program of Interest
                      </label>
                      <CustomSelect
                        value={formData.interest}
                        onChange={(val) => setFormData({ ...formData, interest: val })}
                        options={[
                          {
                            value: "Permanent residence",
                            label: "Permanent Residence (Express Entry / PNP)",
                          },
                          {
                            value: "Study in Canada",
                            label: "Study in Canada (Permit & PGWP)",
                          },
                          {
                            value: "Work permit",
                            label: "Work Permit (LMIA & LMIA-Exempt)",
                          },
                          {
                            value: "Family sponsorship",
                            label: "Family Sponsorship (Spouse / Parents / Children)",
                          },
                          {
                            value: "Business",
                            label: "Business Immigration (Start-Up Visa / PNP)",
                          },
                          { value: "Visitor visa", label: "Visitor Visa / Super Visa" },
                          {
                            value: "Study abroad (licensed profession)",
                            label: "Study Abroad (Licensed Medicine / Law)",
                          },
                          {
                            value: "Citizenship & Naturalization",
                            label: "Citizenship & Naturalization",
                          },
                        ]}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase tracking-wider">
                      Applying From
                    </label>
                    <CustomSelect
                      value={formData.country}
                      onChange={(val) => setFormData({ ...formData, country: val })}
                      searchable={true}
                      options={[
                        { value: "Pakistan", label: "Pakistan" },
                        { value: "India", label: "India" },
                        { value: "Bangladesh", label: "Bangladesh" },
                        { value: "Sri Lanka", label: "Sri Lanka" },
                        { value: "Nepal", label: "Nepal" },
                        { value: "Philippines", label: "Philippines" },
                        {
                          value: "United Arab Emirates",
                          label: "United Arab Emirates",
                        },
                        { value: "United Kingdom", label: "United Kingdom" },
                        {
                          value: "I am already in Canada",
                          label: "I am already in Canada",
                        },
                        { value: "Other", label: "Other Country" },
                      ]}
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase tracking-wider">
                      Briefly describe your profile or questions
                    </label>
                    <textarea
                      rows={4}
                      placeholder="Share your education, years of experience, IELTS score (if taken), and desired timeline..."
                      aria-label="Message"
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/50 text-[var(--ink)] placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-[var(--red)] focus:ring-2 focus:ring-[var(--red)]/20 transition-all text-sm resize-y"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-4 px-6 rounded-xl bg-[var(--red)] hover:bg-[var(--red2)] text-white font-extrabold text-sm shadow-lg shadow-red-500/30 hover:shadow-xl hover:shadow-red-500/40 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    {loading ? (
                      <span>Sending message...</span>
                    ) : (
                      <>
                        <span>Submit Contact Request</span>
                        <span>&rarr;</span>
                      </>
                    )}
                  </button>

                  <p className="text-center text-xs text-slate-500 pt-2">
                    🔒 Your information is confidential and protected by Canadian privacy laws.
                  </p>
                </form>
              )}
            </div>

            {/* Right: Direct Contact & Office Details (5 cols) */}
            <div className="lg:col-span-5 space-y-4">
              {/* Phone Card */}
              <div className="bg-slate-50/80 rounded-2xl p-6 border border-slate-200/90 hover:border-[var(--red)]/40 transition-colors">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 rounded-xl bg-red-100 flex items-center justify-center flex-shrink-0">
                    <Image
                      src="/images/phone.png"
                      alt="Phone"
                      width={20}
                      height={20}
                      className="object-contain"
                    />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-[var(--ink)]">Direct Call</h3>
                    <p className="text-xs text-[var(--mut)]">Canada HQ &amp; PK Regional Office</p>
                  </div>
                </div>
                <div className="space-y-1.5 mt-2">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block">Canada Head Office:</span>
                    <a
                      href="tel:+15873062066"
                      className="text-base font-extrabold text-[var(--red)] hover:underline inline-block"
                    >
                      +1-587-306-2066
                    </a>
                  </div>
                  <div className="pt-1.5 border-t border-slate-200/60">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 block">PK Regional Office:</span>
                    <a
                      href="tel:03041114480"
                      className="text-base font-extrabold text-[var(--ink)] hover:text-[var(--red)] hover:underline inline-block"
                    >
                      0304-111-4480
                    </a>
                  </div>
                </div>
              </div>

              {/* WhatsApp Card */}
              <div className="bg-emerald-50/60 rounded-2xl p-6 border border-emerald-200/80 hover:border-emerald-400 transition-colors">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 rounded-xl bg-emerald-100 flex items-center justify-center flex-shrink-0">
                    <Image
                      src="/images/whatsapp.png"
                      alt="WhatsApp"
                      width={20}
                      height={20}
                      className="object-contain"
                    />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-emerald-950">Direct WhatsApp</h3>
                    <p className="text-xs text-emerald-700">Instant Chat & Document Inquiries</p>
                  </div>
                </div>
                <a
                  href="https://api.whatsapp.com/send?phone=15873062066"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-lg font-extrabold text-emerald-700 hover:underline inline-block mt-1"
                >
                  +1-587-306-2066
                </a>
              </div>

              {/* Email Card */}
              <div className="bg-slate-50/80 rounded-2xl p-6 border border-slate-200/90 hover:border-[var(--red)]/40 transition-colors">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 rounded-xl bg-red-100 flex items-center justify-center flex-shrink-0">
                    <Image
                      src="/images/email.png"
                      alt="Email"
                      width={20}
                      height={20}
                      className="object-contain"
                    />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-[var(--ink)]">Email Inquiries</h3>
                    <p className="text-xs text-[var(--mut)]">Case documentation & submissions</p>
                  </div>
                </div>
                <a
                  href="mailto:info@suncoreimmigration.com"
                  className="text-base font-extrabold text-[var(--ink)] hover:text-[var(--red)] transition-colors inline-block mt-1 break-all"
                >
                  info@suncoreimmigration.com
                </a>
              </div>

              {/* Head Office Location Card */}
              <div className="bg-white rounded-2xl p-6 border border-slate-200/90 shadow-sm">
                <div className="flex items-start gap-3 mb-3">
                  <Image
                    src="/images/map.png"
                    alt="Map"
                    width={20}
                    height={20}
                    className="object-contain flex-shrink-0 mt-0.5"
                  />
                  <div>
                    <h3 className="text-sm font-bold text-[var(--ink)] mb-1">
                      Calgary, Canada (HQ)
                    </h3>
                    <p className="text-xs text-[var(--mut)] leading-relaxed">
                      1000 8 Ave SW, Suite 400, Calgary, AB T2P 3M7, Canada
                    </p>
                  </div>
                </div>
                <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                  <span>Mon – Fri: 9:00 AM – 5:00 PM MST</span>
                  <span className="font-semibold text-emerald-600">● Open</span>
                </div>
              </div>

              {/* CICC Credentials Card */}
              <div className="bg-slate-900 text-white rounded-2xl p-6 shadow-md">
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-lg">🍁</span>
                  <span className="text-xs font-extrabold uppercase tracking-widest text-red-400">
                    CICC Regulated
                  </span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed mb-3">
                  Authorized by the College of Immigration and Citizenship Consultants (CICC). Verification #R710344 / #R531941.
                </p>
                <Link
                  href="/about"
                  className="text-xs font-bold text-white hover:text-red-300 flex items-center gap-1"
                >
                  <span>Learn about our credentials</span>
                  <span>&rarr;</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}