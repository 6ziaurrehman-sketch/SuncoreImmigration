"use client";

import React, { useState, useRef } from "react";
import Link from "next/link";
import CustomSelect from "@/components/ui/CustomSelect";
import { isValidEmail, isValidName, isValidPhone, validateCurrencyAmount } from "@/lib/validation";

interface FormErrors {
  [key: string]: string;
}

interface VisitorVisaAssessmentFormProps {
  embedded?: boolean;
}

export default function VisitorVisaAssessmentForm({
  embedded = false,
}: VisitorVisaAssessmentFormProps) {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [submissionId, setSubmissionId] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});

  // 1. Basic Information
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [streetAddress1, setStreetAddress1] = useState("");
  const [streetAddress2, setStreetAddress2] = useState("");
  const [city, setCity] = useState("");
  const [stateProvince, setStateProvince] = useState("");
  const [postalCode, setPostalCode] = useState("");

  const [cellCountryCode, setCellCountryCode] = useState("+92");
  const [cellPrefix, setCellPrefix] = useState("");
  const [cellNumber, setCellNumber] = useState("");
  const [email, setEmail] = useState("");

  const [dobMonth, setDobMonth] = useState("");
  const [dobDay, setDobDay] = useState("");
  const [dobYear, setDobYear] = useState("");
  const [maritalStatus, setMaritalStatus] = useState("");

  // 2. Education
  const [educationalQualification, setEducationalQualification] = useState("");
  const [institutionName, setInstitutionName] = useState("");

  // 3. Professional Background
  const [profession, setProfession] = useState("");

  // 4. Family Members
  const [spouseFirstName, setSpouseFirstName] = useState("");
  const [spouseLastName, setSpouseLastName] = useState("");
  const [spouseAge, setSpouseAge] = useState("");
  const [spouseEducation, setSpouseEducation] = useState("");
  const [spouseProfession, setSpouseProfession] = useState("");

  // 5. Funds
  const [fundsAvailableCad, setFundsAvailableCad] = useState("");

  // 6. Referral
  const [referralPerson, setReferralPerson] = useState("");

  // Anti-spam honeypot
  const [honeypot, setHoneypot] = useState("");

  const formTopRef = useRef<HTMLDivElement>(null);

  const validateForm = (): boolean => {
    const err: FormErrors = {};

    if (!firstName.trim()) {
      err.firstName = "First name is required";
    } else if (!isValidName(firstName)) {
      err.firstName = "Please enter a valid first name (letters only, min 2 characters)";
    }

    if (!lastName.trim()) {
      err.lastName = "Last name is required";
    } else if (!isValidName(lastName)) {
      err.lastName = "Please enter a valid last name (letters only, min 2 characters)";
    }

    if (!streetAddress1.trim()) err.streetAddress1 = "Street address is required";
    if (!city.trim()) err.city = "City is required";
    if (!stateProvince.trim()) err.stateProvince = "State / Province is required";
    if (!postalCode.trim()) err.postalCode = "Postal / Zip code is required";

    if (!cellNumber.trim()) {
      err.cellPhone = "Cell phone number is required";
    } else if (!isValidPhone(cellNumber)) {
      err.cellPhone = "Please enter a valid phone number (7 to 15 digits)";
    }

    if (!email.trim()) {
      err.email = "Email address is required";
    } else if (!isValidEmail(email)) {
      err.email = "Please enter a valid email address (e.g. name@domain.com)";
    }

    if (!dobMonth || !dobDay || !dobYear) {
      err.dob = "Complete Date of Birth (Month, Day, Year) is required";
    }

    if (!maritalStatus) {
      err.maritalStatus = "Marital status is required";
    }

    if (!educationalQualification) {
      err.educationalQualification = "Educational qualification is required";
    }

    if (!institutionName.trim()) {
      err.institutionName = "Name of institution is required";
    }

    if (!profession.trim()) {
      err.profession = "What is your profession is required";
    }

    const fundsErr = validateCurrencyAmount(fundsAvailableCad, {
      label: "Available funds in CAD",
      required: true,
      min: 1000,
      max: 50000000,
      currency: "CAD",
    });
    if (fundsErr) {
      err.fundsAvailableCad = fundsErr;
    }

    setErrors(err);

    if (Object.keys(err).length > 0) {
      if (formTopRef.current) {
        formTopRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      return false;
    }

    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (honeypot) return;

    if (!validateForm()) return;

    setLoading(true);
    const generatedId = "SCIS-VIS-" + Math.floor(100000 + Math.random() * 900000);
    setSubmissionId(generatedId);

    const payload = {
      formType: "visitor",
      documentTitle: "Visitor & Super Visa Assessment",
      submissionId: generatedId,
      applicantName: `${firstName} ${lastName}`.trim(),
      applicantEmail: email,
      applicantPhone: `${cellCountryCode} ${cellPrefix ? cellPrefix + "-" : ""}${cellNumber}`.trim(),
      sections: [
        {
          title: "1. Basic Information",
          fields: [
            { label: "Full Name", value: `${firstName} ${lastName}`.trim() },
            {
              label: "Mailing Address",
              value: [streetAddress1, streetAddress2, city, stateProvince, postalCode]
                .filter(Boolean)
                .join(", "),
            },
            {
              label: "Cell Phone",
              value: `${cellCountryCode} ${cellPrefix ? cellPrefix + "-" : ""}${cellNumber}`.trim(),
            },
            { label: "Email Address", value: email },
            {
              label: "Date of Birth",
              value: [dobDay, dobMonth, dobYear].filter(Boolean).join("/"),
            },
            { label: "Marital Status", value: maritalStatus },
          ],
        },
        {
          title: "2. Education",
          fields: [
            { label: "Educational Qualification", value: educationalQualification },
            { label: "Institution Name", value: institutionName },
          ],
        },
        {
          title: "3. Professional Background",
          fields: [
            { label: "Profession", value: profession },
          ],
        },
        {
          title: "4. Family Members",
          fields: [
            {
              label: "Spouse Name",
              value: [spouseFirstName, spouseLastName].filter(Boolean).join(" "),
            },
            { label: "Spouse Age", value: spouseAge },
            { label: "Spouse Education", value: spouseEducation },
            { label: "Spouse Profession", value: spouseProfession },
          ],
        },
        {
          title: "5. Funds Available for Visit (CAD)",
          fields: [
            { label: "Liquid Funds Available (CAD)", value: `C$${fundsAvailableCad}` },
          ],
        },
        {
          title: "6. Referral Information",
          fields: [
            { label: "Referred By", value: referralPerson },
          ],
        },
      ],
    };

    try {
      await fetch("/api/assessment", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
    } catch (err) {
      console.error("Failed to submit visitor visa assessment:", err);
    } finally {
      setLoading(false);
      setSubmitted(true);
      if (formTopRef.current) {
        formTopRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  };

  const handleReset = () => {
    setSubmitted(false);
    setSubmissionId("");
    setErrors({});
    if (formTopRef.current) {
      formTopRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <div className={embedded ? "w-full" : "min-h-screen bg-[#faf8f7] text-[var(--ink)]"}>
      {/* Top Header if NOT embedded */}
      {!embedded && (
        <section className="bg-gradient-to-b from-white via-[#fff5f5] to-[#fdecee] border-b border-[var(--line)] py-12 md:py-16">
          <div className="suncore-w">
            <div className="max-w-4xl mx-auto text-center" ref={formTopRef}>
              <nav
                aria-label="Breadcrumb"
                className="flex items-center justify-center gap-2 text-xs md:text-sm text-[var(--mut)] mb-3 font-medium"
              >
                <Link href="/" className="hover:text-[var(--red)] transition-colors">
                  Home
                </Link>
                <span>/</span>
                <Link href="/free-assessment" className="hover:text-[var(--red)] transition-colors">
                  Free Assessment
                </Link>
                <span>/</span>
                <span className="text-[var(--ink)] font-semibold">Visitor Visa Assessment</span>
              </nav>

              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 border border-red-200 shadow-xs text-xs md:text-sm font-bold text-[var(--red)] mb-4">
                <span>✈️</span>
                <span>Canadian Visitor Visa & Super Visa Legal Team • Toronto & Calgary</span>
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-[var(--ink)] tracking-tight leading-tight mb-4">
                Assessment Form for <span className="text-[var(--red)]">Visitor Visa</span>
              </h1>

              <p className="text-sm sm:text-base md:text-lg text-[var(--mut)] max-w-2xl mx-auto leading-relaxed">
                Choose this option for assessment as a visitor to visit Canada for family visits,
                tourism, or business visits. Evaluated by our authorized Canadian immigration experts.
              </p>
            </div>
          </div>
        </section>
      )}

      {/* Main Form Container */}
      <div className={embedded ? "w-full" : "py-10 md:py-16 suncore-w"}>
        <div className="max-w-4xl mx-auto" ref={embedded ? formTopRef : undefined}>
          {submitted ? (
            /* Success Confirmation Card */
            <div className="bg-white rounded-3xl p-8 sm:p-12 border border-emerald-200 shadow-[0_20px_50px_rgba(16,185,129,0.12)] text-center animate-fade-in">
              <div className="w-20 h-20 rounded-full bg-emerald-500 text-white flex items-center justify-center text-4xl font-bold mx-auto mb-6 shadow-xl shadow-emerald-500/25">
                ✓
              </div>

              <span className="inline-block text-xs font-black uppercase tracking-wider text-emerald-700 bg-emerald-50 border border-emerald-200 px-3.5 py-1 rounded-full mb-3">
                Visitor Assessment Received
              </span>

              <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[var(--ink)] mb-3">
                Thank You, {firstName} {lastName}!
              </h2>

              <p className="text-sm sm:text-base text-[var(--mut)] max-w-xl mx-auto mb-6 leading-relaxed">
                Your Canadian Visitor Visa preliminary assessment has been submitted. Our legal team is
                reviewing your background, family ties, and available travel funds to assess your approval
                chances under current IRCC visitor visa criteria.
              </p>

              <div className="inline-flex flex-col sm:flex-row items-center gap-3 p-4 rounded-2xl bg-slate-50 border border-slate-200 mb-8 max-w-lg mx-auto">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                  Application Tracking ID:
                </span>
                <span className="text-base sm:text-lg font-mono font-black text-[var(--red)] bg-white px-3 py-1 rounded-lg border border-red-200 shadow-xs">
                  {submissionId}
                </span>
              </div>

              {/* Profile Details Snapshot */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 text-left max-w-2xl mx-auto mb-8 bg-slate-50/70 p-5 rounded-2xl border border-slate-200/80 text-xs text-slate-700">
                <div>
                  <span className="text-slate-400 block font-semibold">Applicant</span>
                  <span className="font-bold">
                    {firstName} {lastName}
                  </span>
                </div>
                <div>
                  <span className="text-slate-400 block font-semibold">City / Province</span>
                  <span className="font-bold">
                    {city}, {stateProvince}
                  </span>
                </div>
                <div>
                  <span className="text-slate-400 block font-semibold">Profession</span>
                  <span className="font-bold">{profession}</span>
                </div>
                <div>
                  <span className="text-slate-400 block font-semibold">Education</span>
                  <span className="font-bold">{educationalQualification}</span>
                </div>
                <div>
                  <span className="text-slate-400 block font-semibold">Available Funds</span>
                  <span className="font-bold text-emerald-700">{fundsAvailableCad} CAD</span>
                </div>
                <div>
                  <span className="text-slate-400 block font-semibold">Marital Status</span>
                  <span className="font-bold">{maritalStatus}</span>
                </div>
              </div>

              {/* Direct WhatsApp Action */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                <a
                  href={`https://api.whatsapp.com/send?phone=15873062066&text=Hello%20Suncore,%20I%20have%20submitted%20my%20Visitor%20Visa%20Assessment.%20My%20Tracking%20ID%20is%20${submissionId}.%20Please%20review.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto suncore-btn px-6 py-3 rounded-xl text-sm font-bold shadow-md shadow-red-500/20 inline-flex items-center justify-center gap-2"
                >
                  <span>💬</span>
                  <span>Connect on WhatsApp with Case ID</span>
                </a>

                <button
                  type="button"
                  onClick={handleReset}
                  className="w-full sm:w-auto px-6 py-3 rounded-xl text-sm font-bold border border-slate-300 hover:border-slate-500 text-slate-700 hover:text-black transition-colors cursor-pointer"
                >
                  Submit Another Assessment
                </button>
              </div>
            </div>
          ) : (
            /* The Visitor Visa Form */
            <form
              onSubmit={handleSubmit}
              noValidate
              className="bg-white rounded-3xl p-6 sm:p-10 md:p-12 border border-slate-200/90 shadow-[0_12px_45px_rgba(0,0,0,0.06)] relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-[var(--red)] via-[var(--red2)] to-[var(--ink)]" />

              {/* Global Error Alert Banner */}
              {Object.keys(errors).length > 0 && (
                <div className="mb-8 p-4 rounded-2xl bg-red-50 border-2 border-red-300 text-red-900 text-sm animate-shake">
                  <div className="flex items-start gap-3">
                    <span className="text-xl">⚠️</span>
                    <div>
                      <p className="font-bold">
                        Please complete all required fields — {Object.keys(errors).length} item(s) need attention.
                      </p>
                      <p className="text-xs text-red-700 mt-1">
                        Review the highlighted red fields below before submitting your visitor assessment.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Honeypot */}
              <div className="hidden" aria-hidden="true">
                <input
                  type="text"
                  name="website"
                  tabIndex={-1}
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                  autoComplete="off"
                />
              </div>

              {/* SECTION 1: BASIC INFORMATION */}
              <div className="mb-10">
                <div className="flex items-start gap-3.5 pb-3 mb-6 border-b border-slate-200">
                  <div className="w-8 h-8 rounded-xl bg-red-100 text-[var(--red)] font-extrabold text-sm flex items-center justify-center flex-shrink-0 -mt-0.5">
                    1
                  </div>
                  <h2 className="text-xl sm:text-2xl font-extrabold text-[var(--ink)] !m-0 leading-tight">
                    Basic Information
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {/* First Name */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      First Name <span className="text-[var(--red)]">*</span>
                    </label>
                    <input
                      type="text"
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      placeholder="First Name"
                      className={`w-full px-4 py-3 rounded-xl border text-sm transition-all focus:outline-none focus:ring-2 ${
                        errors.firstName
                          ? "border-red-400 bg-red-50/40 focus:ring-red-400"
                          : "border-slate-300 bg-slate-50/50 focus:border-[var(--red)] focus:ring-red-100"
                      }`}
                    />
                    {errors.firstName && (
                      <p className="text-xs text-red-600 mt-1 font-semibold">{errors.firstName}</p>
                    )}
                  </div>

                  {/* Last Name */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Last Name <span className="text-[var(--red)]">*</span>
                    </label>
                    <input
                      type="text"
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      placeholder="Last Name"
                      className={`w-full px-4 py-3 rounded-xl border text-sm transition-all focus:outline-none focus:ring-2 ${
                        errors.lastName
                          ? "border-red-400 bg-red-50/40 focus:ring-red-400"
                          : "border-slate-300 bg-slate-50/50 focus:border-[var(--red)] focus:ring-red-100"
                      }`}
                    />
                    {errors.lastName && (
                      <p className="text-xs text-red-600 mt-1 font-semibold">{errors.lastName}</p>
                    )}
                  </div>

                  {/* Street Address Line 1 */}
                  <div className="md:col-span-2">
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Street Address <span className="text-[var(--red)]">*</span>
                    </label>
                    <input
                      type="text"
                      value={streetAddress1}
                      onChange={(e) => setStreetAddress1(e.target.value)}
                      placeholder="House / Apartment #, Street Name"
                      className={`w-full px-4 py-3 rounded-xl border text-sm transition-all focus:outline-none focus:ring-2 ${
                        errors.streetAddress1
                          ? "border-red-400 bg-red-50/40 focus:ring-red-400"
                          : "border-slate-300 bg-slate-50/50 focus:border-[var(--red)] focus:ring-red-100"
                      }`}
                    />
                    {errors.streetAddress1 && (
                      <p className="text-xs text-red-600 mt-1 font-semibold">
                        {errors.streetAddress1}
                      </p>
                    )}
                  </div>

                  {/* Street Address Line 2 */}
                  <div className="md:col-span-2">
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Street Address Line 2 <span className="text-xs font-normal text-slate-400">(Optional)</span>
                    </label>
                    <input
                      type="text"
                      value={streetAddress2}
                      onChange={(e) => setStreetAddress2(e.target.value)}
                      placeholder="Apartment, suite, unit, building, floor etc."
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-slate-50/50 text-sm focus:outline-none focus:border-[var(--red)]"
                    />
                  </div>

                  {/* City */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      City <span className="text-[var(--red)]">*</span>
                    </label>
                    <input
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="e.g. Lahore / Karachi / Toronto"
                      className={`w-full px-4 py-3 rounded-xl border text-sm transition-all focus:outline-none focus:ring-2 ${
                        errors.city
                          ? "border-red-400 bg-red-50/40 focus:ring-red-400"
                          : "border-slate-300 bg-slate-50/50 focus:border-[var(--red)] focus:ring-red-100"
                      }`}
                    />
                    {errors.city && (
                      <p className="text-xs text-red-600 mt-1 font-semibold">{errors.city}</p>
                    )}
                  </div>

                  {/* State / Province */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      State / Province <span className="text-[var(--red)]">*</span>
                    </label>
                    <input
                      type="text"
                      value={stateProvince}
                      onChange={(e) => setStateProvince(e.target.value)}
                      placeholder="e.g. Punjab / Sindh / Ontario"
                      className={`w-full px-4 py-3 rounded-xl border text-sm transition-all focus:outline-none focus:ring-2 ${
                        errors.stateProvince
                          ? "border-red-400 bg-red-50/40 focus:ring-red-400"
                          : "border-slate-300 bg-slate-50/50 focus:border-[var(--red)] focus:ring-red-100"
                      }`}
                    />
                    {errors.stateProvince && (
                      <p className="text-xs text-red-600 mt-1 font-semibold">
                        {errors.stateProvince}
                      </p>
                    )}
                  </div>

                  {/* Postal / Zip Code */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Postal / Zip Code <span className="text-[var(--red)]">*</span>
                    </label>
                    <input
                      type="text"
                      value={postalCode}
                      onChange={(e) => setPostalCode(e.target.value)}
                      placeholder="e.g. 54000"
                      className={`w-full px-4 py-3 rounded-xl border text-sm transition-all focus:outline-none focus:ring-2 ${
                        errors.postalCode
                          ? "border-red-400 bg-red-50/40 focus:ring-red-400"
                          : "border-slate-300 bg-slate-50/50 focus:border-[var(--red)] focus:ring-red-100"
                      }`}
                    />
                    {errors.postalCode && (
                      <p className="text-xs text-red-600 mt-1 font-semibold">{errors.postalCode}</p>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Email Address
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="example@example.com"
                      className={`w-full px-4 py-3 rounded-xl border text-sm transition-all focus:outline-none focus:ring-2 ${
                        errors.email
                          ? "border-red-400 bg-red-50/40 focus:ring-red-400"
                          : "border-slate-300 bg-slate-50/50 focus:border-[var(--red)] focus:ring-red-100"
                      }`}
                    />
                    {errors.email && (
                      <p className="text-xs text-red-600 mt-1 font-semibold">{errors.email}</p>
                    )}
                  </div>

                  {/* Cell Phone (Extended - 100% Responsive) */}
                  <div className="md:col-span-2">
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Cell Phone <span className="text-[var(--red)]">*</span>
                    </label>
                    <div className="flex flex-wrap sm:flex-nowrap gap-2 w-full">
                      <input
                        type="text"
                        value={cellCountryCode}
                        onChange={(e) => setCellCountryCode(e.target.value)}
                        placeholder="+92"
                        className="w-20 sm:w-24 shrink-0 px-3 py-3 rounded-xl border border-slate-300 bg-slate-50/50 text-sm text-center font-medium focus:outline-none focus:border-[var(--red)]"
                      />
                      <input
                        type="text"
                        value={cellPrefix}
                        onChange={(e) => setCellPrefix(e.target.value)}
                        placeholder="Prefix"
                        className="w-20 sm:w-24 shrink-0 px-2 py-3 rounded-xl border border-slate-300 bg-slate-50/50 text-sm text-center focus:outline-none focus:border-[var(--red)]"
                      />
                      <input
                        type="tel"
                        value={cellNumber}
                        onChange={(e) => setCellNumber(e.target.value)}
                        placeholder="Phone Number (e.g. 300 1234567)"
                        className="flex-1 min-w-[140px] px-3 py-3 rounded-xl border border-slate-300 bg-slate-50/50 text-sm focus:outline-none focus:border-[var(--red)]"
                      />
                    </div>
                    {errors.cellPhone && (
                      <p className="text-xs text-red-600 mt-1 font-semibold">{errors.cellPhone}</p>
                    )}
                  </div>

                  {/* Date of Birth */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Your Date of Birth <span className="text-[var(--red)]">*</span>
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      <input
                        type="number"
                        min="1"
                        max="12"
                        value={dobMonth}
                        onChange={(e) => setDobMonth(e.target.value)}
                        placeholder="MM"
                        className="px-3 py-3 rounded-xl border border-slate-300 bg-slate-50/50 text-sm text-center focus:outline-none focus:border-[var(--red)]"
                      />
                      <input
                        type="number"
                        min="1"
                        max="31"
                        value={dobDay}
                        onChange={(e) => setDobDay(e.target.value)}
                        placeholder="DD"
                        className="px-3 py-3 rounded-xl border border-slate-300 bg-slate-50/50 text-sm text-center focus:outline-none focus:border-[var(--red)]"
                      />
                      <input
                        type="number"
                        min="1940"
                        max="2015"
                        value={dobYear}
                        onChange={(e) => setDobYear(e.target.value)}
                        placeholder="YYYY"
                        className="px-3 py-3 rounded-xl border border-slate-300 bg-slate-50/50 text-sm text-center focus:outline-none focus:border-[var(--red)]"
                      />
                    </div>
                    {errors.dob && (
                      <p className="text-xs text-red-600 mt-1 font-semibold">{errors.dob}</p>
                    )}
                  </div>

                  {/* Marital Status */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Marital Status <span className="text-[var(--red)]">*</span>
                    </label>
                    <CustomSelect
                      value={maritalStatus}
                      onChange={(val) => {
                        setMaritalStatus(val);
                        if (errors.maritalStatus) setErrors({ ...errors, maritalStatus: "" });
                      }}
                      placeholder="Please Select"
                      options={[
                        { value: "Single", label: "Single" },
                        { value: "Married", label: "Married" },
                        { value: "Divorced", label: "Divorced" },
                      ]}
                    />
                    {errors.maritalStatus && (
                      <p className="text-xs text-red-600 mt-1 font-semibold">{errors.maritalStatus}</p>
                    )}
                  </div>
                </div>
              </div>

              {/* SECTION 2: EDUCATION */}
              <div className="mb-10">
                <div className="flex items-start gap-3.5 pb-3 mb-6 border-b border-slate-200">
                  <div className="w-8 h-8 rounded-xl bg-red-100 text-[var(--red)] font-extrabold text-sm flex items-center justify-center flex-shrink-0 -mt-0.5">
                    2
                  </div>
                  <h2 className="text-xl sm:text-2xl font-extrabold text-[var(--ink)] !m-0 leading-tight">
                    Education
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {/* Educational Qualification */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Educational Qualification <span className="text-[var(--red)]">*</span>
                    </label>
                    <CustomSelect
                      value={educationalQualification}
                      onChange={(val) => {
                        setEducationalQualification(val);
                        if (errors.educationalQualification)
                          setErrors({ ...errors, educationalQualification: "" });
                      }}
                      placeholder="Please Select"
                      options={[
                        { value: "PHD/Doctorate", label: "PHD / Doctorate" },
                        { value: "Masters Degree", label: "Masters Degree" },
                        {
                          value: "Bachelors Degree (3 or 4 years)",
                          label: "Bachelors Degree (3 or 4 years)",
                        },
                        {
                          value: "Bachelors Degree (2 years)",
                          label: "Bachelors Degree (2 years)",
                        },
                        { value: "Diploma", label: "Diploma" },
                        { value: "High School", label: "High School" },
                        { value: "Secondary School", label: "Secondary School" },
                      ]}
                    />
                    {errors.educationalQualification && (
                      <p className="text-xs text-red-600 mt-1 font-semibold">
                        {errors.educationalQualification}
                      </p>
                    )}
                  </div>

                  {/* Name of Institution */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Name of Institution <span className="text-[var(--red)]">*</span>
                    </label>
                    <input
                      type="text"
                      value={institutionName}
                      onChange={(e) => setInstitutionName(e.target.value)}
                      placeholder="e.g. University of the Punjab"
                      className={`w-full px-4 py-3 rounded-xl border text-sm transition-all focus:outline-none focus:ring-2 ${
                        errors.institutionName
                          ? "border-red-400 bg-red-50/40 focus:ring-red-400"
                          : "border-slate-300 bg-slate-50/50 focus:border-[var(--red)] focus:ring-red-100"
                      }`}
                    />
                    {errors.institutionName && (
                      <p className="text-xs text-red-600 mt-1 font-semibold">
                        {errors.institutionName}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* SECTION 3: PROFESSIONAL BACKGROUND */}
              <div className="mb-10">
                <div className="flex items-start gap-3.5 pb-3 mb-6 border-b border-slate-200">
                  <div className="w-8 h-8 rounded-xl bg-red-100 text-[var(--red)] font-extrabold text-sm flex items-center justify-center flex-shrink-0 -mt-0.5">
                    3
                  </div>
                  <h2 className="text-xl sm:text-2xl font-extrabold text-[var(--ink)] !m-0 leading-tight">
                    Professional Background
                  </h2>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    What is your profession <span className="text-[var(--red)]">*</span>
                  </label>
                  <input
                    type="text"
                    value={profession}
                    onChange={(e) => setProfession(e.target.value)}
                    placeholder="e.g. Senior Accountant / Business Owner / Government Officer"
                    className={`w-full px-4 py-3 rounded-xl border text-sm transition-all focus:outline-none focus:ring-2 ${
                      errors.profession
                        ? "border-red-400 bg-red-50/40 focus:ring-red-400"
                        : "border-slate-300 bg-slate-50/50 focus:border-[var(--red)] focus:ring-red-100"
                    }`}
                  />
                  {errors.profession && (
                    <p className="text-xs text-red-600 mt-1 font-semibold">{errors.profession}</p>
                  )}
                </div>
              </div>

              {/* SECTION 4: FAMILY MEMBERS */}
              <div className="mb-10">
                <div className="flex items-start gap-3.5 pb-3 mb-6 border-b border-slate-200">
                  <div className="w-8 h-8 rounded-xl bg-red-100 text-[var(--red)] font-extrabold text-sm flex items-center justify-center flex-shrink-0 -mt-0.5">
                    4
                  </div>
                  <h2 className="text-xl sm:text-2xl font-extrabold text-[var(--ink)] !m-0 leading-tight">
                    Family Members
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {/* Spouse First Name */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Name of Spouse <span className="text-xs font-normal text-slate-400">(First Name)</span>
                    </label>
                    <input
                      type="text"
                      value={spouseFirstName}
                      onChange={(e) => setSpouseFirstName(e.target.value)}
                      placeholder="Spouse First Name"
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-slate-50/50 text-sm focus:outline-none focus:border-[var(--red)]"
                    />
                  </div>

                  {/* Spouse Last Name */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Spouse Last Name
                    </label>
                    <input
                      type="text"
                      value={spouseLastName}
                      onChange={(e) => setSpouseLastName(e.target.value)}
                      placeholder="Spouse Last Name"
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-slate-50/50 text-sm focus:outline-none focus:border-[var(--red)]"
                    />
                  </div>

                  {/* Spouse Age */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Spouse's Age
                    </label>
                    <input
                      type="number"
                      value={spouseAge}
                      onChange={(e) => setSpouseAge(e.target.value)}
                      placeholder="e.g. 35"
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-slate-50/50 text-sm focus:outline-none focus:border-[var(--red)]"
                    />
                  </div>

                  {/* Spouse Education */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Spouse's Education
                    </label>
                    <CustomSelect
                      value={spouseEducation}
                      onChange={setSpouseEducation}
                      placeholder="Please Select"
                      options={[
                        { value: "Not Applicable", label: "Not Applicable" },
                        { value: "PHD", label: "PHD" },
                        { value: "Masters Degree", label: "Masters Degree" },
                        { value: "Bachelors Degree", label: "Bachelors Degree" },
                        { value: "Diploma", label: "Diploma" },
                        { value: "High School", label: "High School" },
                        { value: "Secondary School", label: "Secondary School" },
                      ]}
                    />
                  </div>

                  {/* Spouse Profession */}
                  <div className="md:col-span-2">
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      What is your Spouse's profession
                    </label>
                    <input
                      type="text"
                      value={spouseProfession}
                      onChange={(e) => setSpouseProfession(e.target.value)}
                      placeholder="e.g. Teacher / Doctor / Homemaker"
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-slate-50/50 text-sm focus:outline-none focus:border-[var(--red)]"
                    />
                  </div>
                </div>
              </div>

              {/* SECTION 5: FUNDS */}
              <div className="mb-10">
                <div className="flex items-start gap-3.5 pb-3 mb-2 border-b border-slate-200">
                  <div className="w-8 h-8 rounded-xl bg-red-100 text-[var(--red)] font-extrabold text-sm flex items-center justify-center flex-shrink-0 -mt-0.5">
                    5
                  </div>
                  <div className="min-w-0 flex-1">
                    <h2 className="text-xl sm:text-2xl font-extrabold text-[var(--ink)] !m-0 leading-snug">
                      Funds Available for Visit
                    </h2>
                    <p className="text-xs text-slate-500 font-medium mt-1 !m-0">
                      Amount of available funds to bring to Canada during your visit
                    </p>
                  </div>
                </div>

                <div className="pt-4">
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    a) Amount available for visiting Canada in Canadian dollars{" "}
                    <span className="text-[var(--red)]">*</span>
                  </label>
                  <p className="text-xs text-slate-400 mb-2">
                    Includes cash, bank savings certificates, stocks/shares, mutual funds, etc.
                  </p>
                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 font-bold text-slate-400 text-sm">
                      CAD $
                    </span>
                    <input
                      type="text"
                      value={fundsAvailableCad}
                      onChange={(e) => setFundsAvailableCad(e.target.value)}
                      placeholder="e.g. 15,000"
                      className={`w-full pl-16 pr-4 py-3 rounded-xl border text-sm transition-all focus:outline-none focus:ring-2 ${
                        errors.fundsAvailableCad
                          ? "border-red-400 bg-red-50/40 focus:ring-red-400"
                          : "border-slate-300 bg-slate-50/50 focus:border-[var(--red)] focus:ring-red-100"
                      }`}
                    />
                  </div>
                  {errors.fundsAvailableCad && (
                    <p className="text-xs text-red-600 mt-1 font-semibold">
                      {errors.fundsAvailableCad}
                    </p>
                  )}
                </div>
              </div>

              {/* SECTION 6: REFERRAL */}
              <div className="mb-10">
                <div className="flex items-start gap-3.5 pb-3 mb-6 border-b border-slate-200">
                  <div className="w-8 h-8 rounded-xl bg-red-100 text-[var(--red)] font-extrabold text-sm flex items-center justify-center flex-shrink-0 -mt-0.5">
                    6
                  </div>
                  <h2 className="text-xl sm:text-2xl font-extrabold text-[var(--ink)] !m-0 leading-tight">
                    Referral Information
                  </h2>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Name of Person who referred you to us <span className="text-xs font-normal text-slate-400">(Optional)</span>
                  </label>
                  <input
                    type="text"
                    value={referralPerson}
                    onChange={(e) => setReferralPerson(e.target.value)}
                    placeholder="e.g. Mr. Nadeem Qureshi / Suncore Client"
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-slate-50/50 text-sm focus:outline-none focus:border-[var(--red)]"
                  />
                </div>
              </div>

              {/* SUBMIT BUTTON */}
              <div className="pt-6 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="text-xs text-slate-500 font-medium text-center sm:text-left">
                  🔒 Confidential IRCC assessment under CICC regulatory compliance.
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full sm:w-auto suncore-btn px-8 py-4 rounded-xl text-sm font-bold shadow-lg shadow-red-500/25 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  {loading ? (
                    <>
                      <span className="animate-spin inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full" />
                      <span>Reviewing Visitor Profile...</span>
                    </>
                  ) : (
                    <>
                      <span>Submit Visitor Assessment</span>
                      <span>&rarr;</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
