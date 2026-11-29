"use client";

import React, { useState, useRef } from "react";
import Link from "next/link";
import CustomSelect from "@/components/ui/CustomSelect";
import { isValidEmail, isValidName, isValidPhone } from "@/lib/validation";

interface FormErrors {
  [key: string]: string;
}

interface FamilySponsorshipAssessmentFormProps {
  embedded?: boolean;
}

const SPONSOR_RELATIONSHIPS = [
  "Spouse/Partner",
  "Dependent Child",
  "Mother",
  "Father",
  "Grandmother",
  "Grandfather",
];

const FAMILY_SIZES = [
  "1",
  "2",
  "3",
  "4",
  "5",
  "6",
  "7",
  "8",
  "9",
  "10 or more",
];

export default function FamilySponsorshipAssessmentForm({
  embedded = false,
}: FamilySponsorshipAssessmentFormProps = {}) {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [submissionId, setSubmissionId] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});

  // 1. Sponsor's Information
  const [howOld, setHowOld] = useState("");
  const [whoWouldSponsor, setWhoWouldSponsor] = useState<string[]>([]);
  const [sponsoredPast5Years, setSponsoredPast5Years] = useState("");
  const [familySize, setFamilySize] = useState("");
  const [meetsIncomeRequirement, setMeetsIncomeRequirement] = useState("");
  const [collectingSocialAssistance, setCollectingSocialAssistance] = useState("");
  const [hasCriminalRecord, setHasCriminalRecord] = useState("");
  const [hasMedicalCondition, setHasMedicalCondition] = useState("");
  const [additionalInformation, setAdditionalInformation] = useState("");

  // 2. Your Contact Information
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [streetAddress1, setStreetAddress1] = useState("");
  const [streetAddress2, setStreetAddress2] = useState("");
  const [city, setCity] = useState("");
  const [stateProvince, setStateProvince] = useState("");
  const [postalCode, setPostalCode] = useState("");
  const [country, setCountry] = useState("Canada");

  const [email, setEmail] = useState("");
  const [cellCountryCode, setCellCountryCode] = useState("+1");
  const [cellAreaCode, setCellAreaCode] = useState("");
  const [cellPhone, setCellPhone] = useState("");

  // Honeypot anti-spam
  const [honeypot, setHoneypot] = useState("");

  const formTopRef = useRef<HTMLDivElement>(null);

  const toggleSponsorPerson = (relation: string) => {
    if (whoWouldSponsor.includes(relation)) {
      setWhoWouldSponsor(whoWouldSponsor.filter((r) => r !== relation));
    } else {
      setWhoWouldSponsor([...whoWouldSponsor, relation]);
    }
  };

  const validateForm = (): boolean => {
    const err: FormErrors = {};

    // Sponsor Qualification Criteria
    if (!howOld) {
      err.howOld = "Please select your age bracket (must be 18+ to sponsor)";
    }
    if (whoWouldSponsor.length === 0) {
      err.whoWouldSponsor = "Please select at least one person you wish to sponsor";
    }
    if (!collectingSocialAssistance) {
      err.collectingSocialAssistance =
        "Please indicate whether you are collecting social assistance";
    }
    if (!hasCriminalRecord) {
      err.hasCriminalRecord =
        "Please indicate whether the sponsored individual has a criminal record";
    }
    if (!hasMedicalCondition) {
      err.hasMedicalCondition =
        "Please indicate if any sponsored person has a serious medical condition";
    }

    // Contact Information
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

    if (!email.trim()) {
      err.email = "Email address is required";
    } else if (!isValidEmail(email)) {
      err.email = "Please enter a valid email address (e.g. name@domain.com)";
    }

    if (!cellPhone.trim()) {
      err.cellPhone = "Cell phone number is required";
    } else if (!isValidPhone(cellPhone)) {
      err.cellPhone = "Please enter a valid phone number (7 to 15 digits)";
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
    const generatedId = "SCIS-FAM-" + Math.floor(100000 + Math.random() * 900000);
    setSubmissionId(generatedId);

    const payload = {
      formType: "family",
      documentTitle: "Family Class Sponsorship Assessment",
      submissionId: generatedId,
      applicantName: `${firstName} ${lastName}`.trim(),
      applicantEmail: email,
      applicantPhone: `${cellCountryCode} ${cellAreaCode ? cellAreaCode + "-" : ""}${cellPhone}`.trim(),
      sections: [
        {
          title: "1. Sponsor Eligibility & Case Criteria",
          fields: [
            { label: "Sponsor Age Bracket", value: howOld },
            { label: "Who Would You Like to Sponsor", value: whoWouldSponsor.join(", ") },
            { label: "Sponsored in Past 5 Years", value: sponsoredPast5Years },
            { label: "Family Size (Including Dependents)", value: familySize },
            { label: "Meets Income Requirement (LICO)", value: meetsIncomeRequirement },
            { label: "Receiving Social Assistance", value: collectingSocialAssistance },
            { label: "Sponsored Person Criminal Record", value: hasCriminalRecord },
            { label: "Serious Medical Condition", value: hasMedicalCondition },
            { label: "Additional Information / Case Notes", value: additionalInformation },
          ],
        },
        {
          title: "2. Sponsor Contact Details",
          fields: [
            { label: "Full Name", value: `${firstName} ${lastName}`.trim() },
            {
              label: "Mailing Address",
              value: [streetAddress1, streetAddress2, city, stateProvince, postalCode, country]
                .filter(Boolean)
                .join(", "),
            },
            { label: "Email Address", value: email },
            {
              label: "Cell Phone",
              value: `${cellCountryCode} ${cellAreaCode ? cellAreaCode + "-" : ""}${cellPhone}`.trim(),
            },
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
      console.error("Failed to submit family sponsorship assessment:", err);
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
                <span className="text-[var(--ink)] font-semibold">
                  Family Sponsorship Assessment
                </span>
              </nav>

              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 border border-red-200 shadow-xs text-xs md:text-sm font-bold text-[var(--red)] mb-4">
                <span>👨‍👩‍👧‍👦</span>
                <span>Spouse, Children, Parents & Grandparents Sponsorship • Toronto & Calgary</span>
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-[var(--ink)] tracking-tight leading-tight mb-4">
                Family Sponsorship <span className="text-[var(--red)]">Assessment</span>
              </h1>

              <p className="text-sm sm:text-base md:text-lg text-[var(--mut)] max-w-2xl mx-auto leading-relaxed">
                Choose this option for assessment as a sponsor for spouse, common-law partner, kids,
                parents, and grandparents. Evaluated by our authorized CICC Canadian immigration consultants.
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
                Family Assessment Received
              </span>

              <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[var(--ink)] mb-3">
                Thank You, {firstName} {lastName}!
              </h2>

              <p className="text-sm sm:text-base text-[var(--mut)] max-w-xl mx-auto mb-6 leading-relaxed">
                Your Family Class Sponsorship assessment has been received. Our Toronto and Calgary family
                immigration legal team is evaluating your eligibility as a Canadian sponsor, LICO minimum
                income criteria, and processing timeline for sponsoring{" "}
                <span className="font-bold text-[var(--ink)]">
                  {whoWouldSponsor.join(", ") || "family members"}
                </span>
                .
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
                  <span className="text-slate-400 block font-semibold">Sponsor Name</span>
                  <span className="font-bold">
                    {firstName} {lastName}
                  </span>
                </div>
                <div>
                  <span className="text-slate-400 block font-semibold">Sponsoring</span>
                  <span className="font-bold">{whoWouldSponsor.join(", ") || "N/A"}</span>
                </div>
                <div>
                  <span className="text-slate-400 block font-semibold">Family Size</span>
                  <span className="font-bold">{familySize || "N/A"}</span>
                </div>
                <div>
                  <span className="text-slate-400 block font-semibold">Location</span>
                  <span className="font-bold">
                    {city}, {stateProvince}
                  </span>
                </div>
                <div>
                  <span className="text-slate-400 block font-semibold">Income LICO</span>
                  <span className="font-bold text-emerald-700">
                    {meetsIncomeRequirement === "yes" ? "Met / Verified" : "Under Review"}
                  </span>
                </div>
                <div>
                  <span className="text-slate-400 block font-semibold">Social Assistance</span>
                  <span className="font-bold">{collectingSocialAssistance || "No"}</span>
                </div>
              </div>

              {/* Direct WhatsApp Action */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                <a
                  href={`https://api.whatsapp.com/send?phone=15873062066&text=Hello%20Suncore,%20I%20have%20submitted%20my%20Family%20Sponsorship%20Assessment.%20My%20Tracking%20ID%20is%20${submissionId}.%20Please%20review.`}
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
            /* The JotForm Family Sponsorship Assessment Form */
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
                        Review the highlighted red fields below before submitting your family sponsorship assessment.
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

              {/* SECTION 1: SPONSOR'S INFORMATION */}
              <div className="mb-10">
                <div className="flex items-start gap-3.5 pb-3 mb-6 border-b border-slate-200">
                  <div className="w-8 h-8 rounded-xl bg-red-100 text-[var(--red)] font-extrabold text-sm flex items-center justify-center flex-shrink-0 -mt-0.5">
                    1
                  </div>
                  <h2 className="text-xl sm:text-2xl font-extrabold text-[var(--ink)] !m-0 leading-tight">
                    Sponsor's Information
                  </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-6">
                  {/* How old are you */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      How old are you? <span className="text-[var(--red)]">*</span>
                    </label>
                    <CustomSelect
                      value={howOld}
                      onChange={(val) => {
                        setHowOld(val);
                        if (errors.howOld) setErrors({ ...errors, howOld: "" });
                      }}
                      placeholder="Please Select"
                      options={[
                        {
                          value: "17 or above",
                          label: "18 or above (Eligible to Sponsor)",
                        },
                        { value: "Under 17", label: "Under 18" },
                      ]}
                    />
                    {errors.howOld && (
                      <p className="text-xs text-red-600 mt-1 font-semibold">{errors.howOld}</p>
                    )}
                  </div>

                  {/* Size of family */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      What is the size of your family?
                    </label>
                    <p className="text-[11px] text-slate-400 mb-1.5">
                      Include immediate family in Canada + individuals you want to sponsor
                    </p>
                    <CustomSelect
                      value={familySize}
                      onChange={setFamilySize}
                      placeholder="Please Select Family Size"
                      options={FAMILY_SIZES.map((fs) => ({
                        value: fs,
                        label: `${fs} ${fs === "1" ? "person" : "persons"}`,
                      }))}
                    />
                  </div>
                </div>

                {/* Who would you like to Sponsor? (Multi-select Checkboxes) */}
                <div className="mb-6">
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                    Who would you like to Sponsor? <span className="text-[var(--red)]">*</span>
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {SPONSOR_RELATIONSHIPS.map((rel) => {
                      const isChecked = whoWouldSponsor.includes(rel);
                      return (
                        <div
                          key={rel}
                          onClick={() => toggleSponsorPerson(rel)}
                          className={`p-3.5 rounded-xl border text-xs font-bold cursor-pointer transition-all flex items-center gap-2.5 select-none ${
                            isChecked
                              ? "bg-red-50 border-[var(--red)] text-[var(--red)] shadow-xs"
                              : "bg-white border-slate-200 text-slate-700 hover:border-slate-300"
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={isChecked}
                            readOnly
                            className="w-4 h-4 accent-[var(--red)] rounded cursor-pointer"
                          />
                          <span>{rel}</span>
                        </div>
                      );
                    })}
                  </div>
                  {errors.whoWouldSponsor && (
                    <p className="text-xs text-red-600 mt-1.5 font-semibold">
                      {errors.whoWouldSponsor}
                    </p>
                  )}
                </div>

                {/* Sponsored in past 5 years? */}
                <div className="mb-6">
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Have you (or your co-signer, if applicable) sponsored anyone for permanent residence to Canada in the past five years?
                  </label>
                  <CustomSelect
                    value={sponsoredPast5Years}
                    onChange={setSponsoredPast5Years}
                    placeholder="Please Select"
                    options={[
                      { value: "Yes", label: "Yes" },
                      { value: "No", label: "No" },
                    ]}
                  />
                </div>

                {/* Income / LICO Box (Notice of Assessment Line 15000) */}
                <div className="bg-slate-50/80 p-5 rounded-2xl border border-slate-200/90 mb-6">
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                    Minimum Necessary Income (LICO Requirement)
                  </label>
                  <p className="text-xs text-slate-600 leading-relaxed mb-3">
                    For each respective year, did you (and your co-signer, if applicable) meet or exceed the combined Canadian taxable income required under IRCC LICO thresholds?
                  </p>
                  <div className="flex items-center gap-6">
                    <label className="flex items-center gap-2 cursor-pointer text-sm font-bold text-slate-700">
                      <input
                        type="radio"
                        name="meetsIncomeRequirement"
                        value="yes"
                        checked={meetsIncomeRequirement === "yes"}
                        onChange={() => setMeetsIncomeRequirement("yes")}
                        className="w-4 h-4 accent-[var(--red)] cursor-pointer"
                      />
                      <span>Yes (Meets minimum threshold)</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer text-sm font-bold text-slate-700">
                      <input
                        type="radio"
                        name="meetsIncomeRequirement"
                        value="no"
                        checked={meetsIncomeRequirement === "no"}
                        onChange={() => setMeetsIncomeRequirement("no")}
                        className="w-4 h-4 accent-[var(--red)] cursor-pointer"
                      />
                      <span>No</span>
                    </label>
                  </div>
                </div>

                {/* Eligibility Screening Dropdowns */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-6">
                  {/* Social assistance */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Collecting Social Assistance? <span className="text-[var(--red)]">*</span>
                    </label>
                    <p className="text-[11px] text-slate-400 mb-1">
                      (For any reason other than disability)
                    </p>
                    <CustomSelect
                      value={collectingSocialAssistance}
                      onChange={(val) => {
                        setCollectingSocialAssistance(val);
                        if (errors.collectingSocialAssistance)
                          setErrors({ ...errors, collectingSocialAssistance: "" });
                      }}
                      placeholder="Please Select"
                      options={[
                        { value: "No", label: "No" },
                        { value: "yes", label: "Yes" },
                      ]}
                    />
                    {errors.collectingSocialAssistance && (
                      <p className="text-xs text-red-600 mt-1 font-semibold">
                        {errors.collectingSocialAssistance}
                      </p>
                    )}
                  </div>

                  {/* Criminal record */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Criminal Record? <span className="text-[var(--red)]">*</span>
                    </label>
                    <p className="text-[11px] text-slate-400 mb-1">
                      (Does person to sponsor have criminal record?)
                    </p>
                    <CustomSelect
                      value={hasCriminalRecord}
                      onChange={(val) => {
                        setHasCriminalRecord(val);
                        if (errors.hasCriminalRecord)
                          setErrors({ ...errors, hasCriminalRecord: "" });
                      }}
                      placeholder="Please Select"
                      options={[
                        { value: "No", label: "No" },
                        { value: "yes", label: "Yes" },
                      ]}
                    />
                    {errors.hasCriminalRecord && (
                      <p className="text-xs text-red-600 mt-1 font-semibold">
                        {errors.hasCriminalRecord}
                      </p>
                    )}
                  </div>

                  {/* Medical condition */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Serious Medical Condition? <span className="text-[var(--red)]">*</span>
                    </label>
                    <p className="text-[11px] text-slate-400 mb-1">
                      (Do any persons sponsored have condition?)
                    </p>
                    <CustomSelect
                      value={hasMedicalCondition}
                      onChange={(val) => {
                        setHasMedicalCondition(val);
                        if (errors.hasMedicalCondition)
                          setErrors({ ...errors, hasMedicalCondition: "" });
                      }}
                      placeholder="Please Select"
                      options={[
                        { value: "No", label: "No" },
                        { value: "yes", label: "Yes" },
                      ]}
                    />
                    {errors.hasMedicalCondition && (
                      <p className="text-xs text-red-600 mt-1 font-semibold">
                        {errors.hasMedicalCondition}
                      </p>
                    )}
                  </div>
                </div>

                {/* Additional Information */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Additional Information / Questions
                  </label>
                  <textarea
                    rows={3}
                    value={additionalInformation}
                    onChange={(e) => setAdditionalInformation(e.target.value)}
                    placeholder="If you have additional information to share or have any questions or comments, use this space..."
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-slate-50/50 text-xs focus:outline-none focus:border-[var(--red)]"
                  />
                </div>
              </div>

              {/* SECTION 2: YOUR CONTACT INFORMATION */}
              <div className="mb-10">
                <div className="flex items-start gap-3.5 pb-3 mb-6 border-b border-slate-200">
                  <div className="w-8 h-8 rounded-xl bg-red-100 text-[var(--red)] font-extrabold text-sm flex items-center justify-center flex-shrink-0 -mt-0.5">
                    2
                  </div>
                  <h2 className="text-xl sm:text-2xl font-extrabold text-[var(--ink)] !m-0 leading-tight">
                    Your Contact Information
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
                      className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:ring-2 ${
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
                      className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:ring-2 ${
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
                      placeholder="Street Address"
                      className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:ring-2 ${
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
                      placeholder="Apartment, suite, unit, etc."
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
                      placeholder="e.g. Toronto / Mississauga"
                      className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:ring-2 ${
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
                      placeholder="e.g. Ontario / Alberta"
                      className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:ring-2 ${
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
                      placeholder="e.g. M5H 2N2"
                      className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:ring-2 ${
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
                      className={`w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:ring-2 ${
                        errors.email
                          ? "border-red-400 bg-red-50/40 focus:ring-red-400"
                          : "border-slate-300 bg-slate-50/50 focus:border-[var(--red)] focus:ring-red-100"
                      }`}
                    />
                    {errors.email && (
                      <p className="text-xs text-red-600 mt-1 font-semibold">{errors.email}</p>
                    )}
                  </div>

                  {/* Cell Phone Number (100% Responsive on Mobile & Desktop) */}
                  <div className="md:col-span-2">
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Cell Phone Number <span className="text-[var(--red)]">*</span>
                    </label>
                    <div className="flex flex-wrap sm:flex-nowrap gap-2 w-full">
                      <input
                        type="text"
                        value={cellCountryCode}
                        onChange={(e) => setCellCountryCode(e.target.value)}
                        placeholder="+1"
                        className="w-20 sm:w-24 shrink-0 px-3 py-3 rounded-xl border border-slate-300 bg-slate-50/50 text-sm text-center font-medium focus:outline-none focus:border-[var(--red)]"
                      />
                      <input
                        type="text"
                        value={cellAreaCode}
                        onChange={(e) => setCellAreaCode(e.target.value)}
                        placeholder="Area"
                        className="w-20 sm:w-24 shrink-0 px-2 py-3 rounded-xl border border-slate-300 bg-slate-50/50 text-sm text-center focus:outline-none focus:border-[var(--red)]"
                      />
                      <input
                        type="tel"
                        value={cellPhone}
                        onChange={(e) => setCellPhone(e.target.value)}
                        placeholder="Phone Number"
                        className="flex-1 min-w-[140px] px-3 py-3 rounded-xl border border-slate-300 bg-slate-50/50 text-sm focus:outline-none focus:border-[var(--red)]"
                      />
                    </div>
                    {errors.cellPhone && (
                      <p className="text-xs text-red-600 mt-1 font-semibold">{errors.cellPhone}</p>
                    )}
                  </div>
                </div>
              </div>

              {/* SUBMIT BUTTON */}
              <div className="pt-6 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="text-xs text-slate-500 font-medium text-center sm:text-left">
                  🔒 Confidential evaluation under CICC College of Immigration Consultants Code of Conduct.
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full sm:w-auto suncore-btn px-8 py-4 rounded-xl text-sm font-bold shadow-lg shadow-red-500/25 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  {loading ? (
                    <>
                      <span className="animate-spin inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full" />
                      <span>Evaluating Sponsorship Profile...</span>
                    </>
                  ) : (
                    <>
                      <span>Submit Family Assessment</span>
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
