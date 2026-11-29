"use client";

import React, { useState, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import CustomSelect from "@/components/ui/CustomSelect";
import { isValidEmail, isValidName, isValidPhone, validateCurrencyAmount, validateInteger } from "@/lib/validation";

interface FormErrors {
  [key: string]: string;
}

interface SkilledWorkerAssessmentFormProps {
  embedded?: boolean;
}

export default function SkilledWorkerAssessmentForm({
  embedded = false,
}: SkilledWorkerAssessmentFormProps = {}) {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [submissionId, setSubmissionId] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});

  // Form Fields State
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [streetAddress1, setStreetAddress1] = useState("");
  const [streetAddress2, setStreetAddress2] = useState("");
  const [city, setCity] = useState("");
  const [stateProvince, setStateProvince] = useState("");
  const [postalCode, setPostalCode] = useState("");
  const [country, setCountry] = useState("Pakistan");

  const [cellPhoneCode, setCellPhoneCode] = useState("+92");
  const [cellPhone, setCellPhone] = useState("");
  const [landline, setLandline] = useState("");
  const [email, setEmail] = useState("");
  const [dob, setDob] = useState("");
  const [yearsOfStudy, setYearsOfStudy] = useState("");
  const [maritalStatus, setMaritalStatus] = useState("");
  const [preferredAppointmentDate, setPreferredAppointmentDate] = useState("");

  // Education
  const [educationalQualification, setEducationalQualification] = useState("");
  const [institutionName, setInstitutionName] = useState("");

  // Professional Background
  const [profession, setProfession] = useState("");
  const [yearsOfExperience, setYearsOfExperience] = useState("");
  const [cvFile, setCvFile] = useState<File | null>(null);
  const [cvError, setCvError] = useState("");

  // Language Skills
  const [appearedInIelts, setAppearedInIelts] = useState("");
  const [ieltsReading, setIeltsReading] = useState("");
  const [ieltsWriting, setIeltsWriting] = useState("");
  const [ieltsSpeaking, setIeltsSpeaking] = useState("");
  const [ieltsListening, setIeltsListening] = useState("");

  // Family Members
  const [spouseFirstName, setSpouseFirstName] = useState("");
  const [spouseLastName, setSpouseLastName] = useState("");
  const [spouseProfession, setSpouseProfession] = useState("");
  const [kidsUnder21, setKidsUnder21] = useState("0");
  const [kidsOver22, setKidsOver22] = useState("0");

  // Relationship in Canada
  const [hasRelativesInCanada, setHasRelativesInCanada] = useState("");
  const [relativeRelationship, setRelativeRelationship] = useState("");
  const [relativeLocation, setRelativeLocation] = useState("");
  const [hasJobOffer, setHasJobOffer] = useState("");

  // Settlement Funds (CAD)
  const [assetsAmount, setAssetsAmount] = useState("");
  const [liabilitiesAmount, setLiabilitiesAmount] = useState("");
  const [settlementFunds, setSettlementFunds] = useState("");

  // Referral & Comments
  const [howDidYouHear, setHowDidYouHear] = useState<string[]>([]);
  const [referredByPerson, setReferredByPerson] = useState("");
  const [comments, setComments] = useState("");

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Auto-calculate settlement funds when assets or liabilities change
  const handleAssetsChange = (val: string) => {
    setAssetsAmount(val);
    const a = parseFloat(val.replace(/[^0-9.]/g, "")) || 0;
    const l = parseFloat(liabilitiesAmount.replace(/[^0-9.]/g, "")) || 0;
    const diff = Math.max(0, a - l);
    if (!settlementFunds || settlementFunds === "0" || parseFloat(settlementFunds) === a) {
      setSettlementFunds(diff > 0 ? diff.toString() : "");
    }
  };

  const handleLiabilitiesChange = (val: string) => {
    setLiabilitiesAmount(val);
    const a = parseFloat(assetsAmount.replace(/[^0-9.]/g, "")) || 0;
    const l = parseFloat(val.replace(/[^0-9.]/g, "")) || 0;
    const diff = Math.max(0, a - l);
    setSettlementFunds(diff > 0 ? diff.toString() : "");
  };

  // CV File Selection & Validation
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCvError("");
    const file = e.target.files?.[0];
    if (!file) return;

    const allowedExtensions = ["pdf", "doc", "docx", "txt"];
    const ext = file.name.split(".").pop()?.toLowerCase() || "";

    if (!allowedExtensions.includes(ext)) {
      setCvError("Only PDF, DOC, DOCX, and TXT files are accepted.");
      setCvFile(null);
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      setCvError("File size exceeds 10MB limit. Please upload a smaller file.");
      setCvFile(null);
      return;
    }

    setCvFile(file);
  };

  const removeFile = () => {
    setCvFile(null);
    setCvError("");
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  // Referral checkboxes toggle
  const toggleReferral = (source: string) => {
    if (howDidYouHear.includes(source)) {
      setHowDidYouHear(howDidYouHear.filter((s) => s !== source));
    } else {
      setHowDidYouHear([...howDidYouHear, source]);
    }
  };

  // Comprehensive Validation
  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    // Basic Info
    if (!firstName.trim()) {
      newErrors.firstName = "First name is required";
    } else if (!isValidName(firstName)) {
      newErrors.firstName = "Please enter a valid first name (letters only, min 2 characters)";
    }

    if (!lastName.trim()) {
      newErrors.lastName = "Last name is required";
    } else if (!isValidName(lastName)) {
      newErrors.lastName = "Please enter a valid last name (letters only, min 2 characters)";
    }

    if (!streetAddress1.trim()) newErrors.streetAddress1 = "Street address is required";
    if (!city.trim()) newErrors.city = "City is required";
    if (!stateProvince.trim()) newErrors.stateProvince = "State / Province is required";
    if (!postalCode.trim()) newErrors.postalCode = "Postal / Zip code is required";

    if (!cellPhone.trim()) {
      newErrors.cellPhone = "Cell phone number is required";
    } else if (!isValidPhone(cellPhone)) {
      newErrors.cellPhone = "Please enter a valid phone number (7 to 15 digits)";
    }

    if (!email.trim()) {
      newErrors.email = "Email address is required";
    } else if (!isValidEmail(email)) {
      newErrors.email = "Please enter a valid email address (e.g. name@domain.com)";
    }

    if (!dob) {
      newErrors.dob = "Date of birth is required";
    } else {
      const birthDate = new Date(dob);
      const today = new Date();
      if (isNaN(birthDate.getTime())) {
        newErrors.dob = "Invalid date of birth";
      } else if (birthDate > today) {
        newErrors.dob = "Date of birth cannot be in the future";
      } else {
        const age = today.getFullYear() - birthDate.getFullYear();
        if (age < 18) {
          newErrors.dob = "Principal applicant must be at least 18 years of age";
        } else if (age > 100) {
          newErrors.dob = "Please enter a valid date of birth";
        }
      }
    }

    const studyErr = validateInteger(yearsOfStudy, { label: "Total years of study", min: 1, max: 30 });
    if (studyErr) {
      newErrors.yearsOfStudy = studyErr;
    }

    if (!maritalStatus) newErrors.maritalStatus = "Please select your marital status";

    // Education
    if (!educationalQualification) {
      newErrors.educationalQualification = "Please select your highest educational qualification";
    }
    if (!institutionName.trim()) {
      newErrors.institutionName = "Name of university or institution is required";
    }

    // Professional Background
    if (!profession.trim()) newErrors.profession = "Please specify your profession or occupation";
    if (!yearsOfExperience) {
      newErrors.yearsOfExperience = "Please select your years of work experience";
    }

    // Language Skills
    if (!appearedInIelts) {
      newErrors.appearedInIelts = "Please specify whether you have taken an IELTS test";
    }
    if (!ieltsReading) newErrors.ieltsReading = "Please select your Reading score band";
    if (!ieltsWriting) newErrors.ieltsWriting = "Please select your Writing score band";
    if (!ieltsSpeaking) newErrors.ieltsSpeaking = "Please select your Speaking score band";
    if (!ieltsListening) newErrors.ieltsListening = "Please select your Listening score band";

    // Relatives in Canada
    if (!hasRelativesInCanada) {
      newErrors.hasRelativesInCanada = "Please specify if you have relatives in Canada";
    } else if (hasRelativesInCanada === "yes") {
      if (!relativeRelationship.trim()) {
        newErrors.relativeRelationship = "Please specify relationship with Canadian relative";
      }
      if (!relativeLocation.trim()) {
        newErrors.relativeLocation = "Please specify city/province where relatives reside";
      }
    }

    if (!hasJobOffer) {
      newErrors.hasJobOffer = "Please specify if you hold a Canadian job offer";
    }

    // Settlement Funds
    const assetsErr = validateCurrencyAmount(assetsAmount, {
      label: "Total assets",
      required: true,
      min: 1000,
      max: 50000000,
      currency: "CAD",
    });
    if (assetsErr) {
      newErrors.assetsAmount = assetsErr;
    }

    if (liabilitiesAmount.trim()) {
      const liabErr = validateCurrencyAmount(liabilitiesAmount, {
        label: "Total liabilities",
        required: false,
        min: 0,
        max: 50000000,
        currency: "CAD",
      });
      if (liabErr) {
        newErrors.liabilitiesAmount = liabErr;
      } else {
        const aNum = parseFloat(assetsAmount.replace(/[$,\s]/g, "")) || 0;
        const lNum = parseFloat(liabilitiesAmount.replace(/[$,\s]/g, "")) || 0;
        if (lNum > aNum && aNum > 0) {
          newErrors.liabilitiesAmount = "Total liabilities cannot exceed total assets";
        }
      }
    }

    if (settlementFunds.trim()) {
      const fundsErr = validateCurrencyAmount(settlementFunds, {
        label: "Available settlement funds",
        required: false,
        min: 0,
        max: 50000000,
        currency: "CAD",
      });
      if (fundsErr) {
        newErrors.settlementFunds = fundsErr;
      }
    }

    // Referral
    if (howDidYouHear.length === 0) {
      newErrors.howDidYouHear = "Please select at least one option for how you heard about us";
    }

    setErrors(newErrors);

    // Scroll to the first error element if any
    const errorKeys = Object.keys(newErrors);
    if (errorKeys.length > 0) {
      const firstErrorEl = document.getElementById(`field-${errorKeys[0]}`);
      if (firstErrorEl) {
        firstErrorEl.scrollIntoView({ behavior: "smooth", block: "center" });
      }
      return false;
    }

    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setLoading(true);
    const generatedId = "SCIS-SKW-" + Math.floor(100000 + Math.random() * 900000);
    setSubmissionId(generatedId);

    const payload = {
      formType: "skilled-worker",
      documentTitle: "Skilled Worker Assessment",
      submissionId: generatedId,
      applicantName: `${firstName} ${lastName}`.trim(),
      applicantEmail: email,
      applicantPhone: `${cellPhoneCode} ${cellPhone}`.trim(),
      sections: [
        {
          title: "1. Basic Information",
          fields: [
            { label: "Full Name", value: `${firstName} ${lastName}`.trim() },
            {
              label: "Mailing Address",
              value: [streetAddress1, streetAddress2, city, stateProvince, postalCode, country]
                .filter(Boolean)
                .join(", "),
            },
            { label: "Cell Phone", value: `${cellPhoneCode} ${cellPhone}`.trim() },
            { label: "Landline Phone", value: landline },
            { label: "Email Address", value: email },
            { label: "Date of Birth", value: dob },
            { label: "Years of Full-Time Education", value: yearsOfStudy },
            { label: "Marital Status", value: maritalStatus },
            { label: "Preferred Appointment Date", value: preferredAppointmentDate },
          ],
        },
        {
          title: "2. Education",
          fields: [
            { label: "Highest Educational Qualification", value: educationalQualification },
            { label: "Name of Institution / University", value: institutionName },
          ],
        },
        {
          title: "3. Professional Background & CV",
          fields: [
            { label: "Profession / Primary Occupation", value: profession },
            { label: "Years of Experience", value: yearsOfExperience },
            { label: "CV Document Attached", value: cvFile ? cvFile.name : "None attached" },
          ],
        },
        {
          title: "4. Language Skills (IELTS / CELPIP / PTE)",
          fields: [
            { label: "Appeared in Language Test", value: appearedInIelts },
            { label: "IELTS Reading Band", value: ieltsReading },
            { label: "IELTS Writing Band", value: ieltsWriting },
            { label: "IELTS Speaking Band", value: ieltsSpeaking },
            { label: "IELTS Listening Band", value: ieltsListening },
          ],
        },
        {
          title: "5. Family Members",
          fields: [
            {
              label: "Spouse Name",
              value: [spouseFirstName, spouseLastName].filter(Boolean).join(" "),
            },
            { label: "Spouse Profession", value: spouseProfession },
            { label: "Children 21 Years or Younger", value: kidsUnder21 },
            { label: "Children 22 Years or Older", value: kidsOver22 },
          ],
        },
        {
          title: "6. Relationship in Canada & Job Offer",
          fields: [
            { label: "Relatives in Canada", value: hasRelativesInCanada },
            { label: "Relative Relationship", value: relativeRelationship },
            { label: "Relative Location / Province", value: relativeLocation },
            { label: "Valid Job Offer in Canada", value: hasJobOffer },
          ],
        },
        {
          title: "7. Settlement Funds (CAD)",
          fields: [
            { label: "Total Assets (CAD)", value: assetsAmount ? `C$${assetsAmount}` : "" },
            { label: "Total Liabilities (CAD)", value: liabilitiesAmount ? `C$${liabilitiesAmount}` : "" },
            { label: "Available Settlement Funds (CAD)", value: settlementFunds ? `C$${settlementFunds}` : "" },
          ],
        },
        {
          title: "8. Referral & Comments",
          fields: [
            { label: "Referral Source", value: howDidYouHear.join(", ") },
            { label: "Referred by Person", value: referredByPerson },
            { label: "Additional Comments", value: comments },
          ],
        },
      ],
    };

    try {
      const formData = new FormData();
      formData.append("payload", JSON.stringify(payload));
      if (cvFile) {
        formData.append("cvFile", cvFile);
      }

      await fetch("/api/assessment", {
        method: "POST",
        body: formData,
      });
    } catch (err) {
      console.error("Failed to submit skilled worker assessment:", err);
    } finally {
      setLoading(false);
      setSubmitted(true);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const ieltsBandOptions = [
    { label: "9.0", val: "9" },
    { label: "8.5", val: "8.5" },
    { label: "8.0", val: "8" },
    { label: "7.5", val: "7.5" },
    { label: "7.0", val: "7" },
    { label: "6.5", val: "6.5" },
    { label: "6.0", val: "6" },
    { label: "< 6.0", val: "Less then 6" },
  ];

  return (
    <div className={embedded ? "w-full" : "min-h-screen bg-[#faf9f8] py-12 md:py-20"}>
      <div className={embedded ? "w-full" : "suncore-w"}>
        <div className="max-w-4xl mx-auto">
          {/* Breadcrumb Navigation */}
          {!embedded && (
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-2 text-xs md:text-sm text-[var(--mut)] mb-6 font-medium"
            >
              <Link href="/" className="hover:text-[var(--red)] transition-colors">
                Home
              </Link>
              <span>/</span>
              <Link href="/free-assessment" className="hover:text-[var(--red)] transition-colors">
                Free Assessment
              </Link>
              <span>/</span>
              <span className="text-[var(--ink)] font-semibold">Skilled Worker Assessment</span>
            </nav>
          )}

          {/* Form Header Banner */}
          {!embedded && (
            <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/90 shadow-sm mb-8 text-center relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-[var(--red)] via-[var(--red2)] to-[var(--ink)]" />

              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-50 border border-red-200/80 text-xs font-bold text-[var(--red)] mb-4">
                <span>🇨🇦</span>
                <span>Express Entry & Provincial Nominee Programs</span>
              </div>

              <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[var(--ink)] tracking-tight mb-3">
                Preliminary Assessment Form for Skilled Workers
              </h1>

              <p className="text-sm sm:text-base text-[var(--mut)] max-w-2xl mx-auto leading-relaxed">
                Please complete all sections accurately. Our authorized team of CICC-licensed Canadian
                immigration consultants in Toronto & Calgary will evaluate your CRS score, provincial eligibility,
                and immigration route within one business day.
              </p>

              {/* Quick Metrics */}
              <div className="flex flex-wrap items-center justify-center gap-4 mt-6 pt-6 border-t border-slate-100 text-xs font-semibold text-slate-600">
                <span className="flex items-center gap-1.5">
                  <span className="text-emerald-600 font-bold">✓</span> 100% Confidential
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="text-emerald-600 font-bold">✓</span> No Consultation Fee
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="text-emerald-600 font-bold">✓</span> Direct RCIC Evaluation
                </span>
              </div>
            </div>
          )}

          {/* Success State Screen */}
          {submitted ? (
            <div className="bg-white rounded-3xl p-8 sm:p-12 border border-emerald-200 shadow-xl text-center animate-fade-in">
              <div className="w-20 h-20 rounded-full bg-emerald-500 text-white flex items-center justify-center text-4xl font-bold mx-auto mb-6 shadow-lg shadow-emerald-500/25">
                ✓
              </div>
              <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full border border-emerald-200">
                Application Submitted Successfully
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-emerald-950 mt-3 mb-2">
                Thank You, {firstName} {lastName}!
              </h2>
              <p className="text-sm text-slate-600 mb-4 font-mono font-bold">
                Application Tracking ID: <span className="text-[var(--red)]">{submissionId}</span>
              </p>
              <p className="text-sm sm:text-base text-slate-700 max-w-xl mx-auto leading-relaxed mb-8">
                Your Preliminary Assessment for Skilled Workers has been received by our Toronto and Calgary
                legal team. Our licensed RCIC consultants will analyze your qualifications, calculate your Express Entry
                CRS ranking, check Provincial Nominee (PNP) alignments, and contact you via email at <b>{email}</b> and
                WhatsApp at <b>{cellPhoneCode} {cellPhone}</b> within 1 business day.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-4">
                <a
                  href={`https://api.whatsapp.com/send?phone=15873062066&text=Hello%20Suncore%20Team,%20I%20just%20submitted%20Skilled%20Worker%20Assessment%20ID%20${submissionId}%20for%20${encodeURIComponent(
                    firstName + " " + lastName
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-md transition-all flex items-center gap-2"
                >
                  <Image src="/images/whatsapp.png" alt="WhatsApp" width={18} height={18} />
                  <span>Connect on WhatsApp with Case ID</span>
                </a>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setErrors({});
                  }}
                  className="px-6 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-sm transition-all"
                >
                  Submit Another Assessment
                </button>
              </div>
            </div>
          ) : (
            /* Main Form */
            <form onSubmit={handleSubmit} noValidate className="space-y-8">
              {/* Global Error Banner if validation fails */}
              {Object.keys(errors).length > 0 && (
                <div
                  role="alert"
                  className="bg-red-50 border-2 border-red-300 rounded-2xl p-4 sm:p-5 text-red-900 flex items-start gap-3 animate-shake"
                >
                  <span className="text-2xl flex-shrink-0">⚠️</span>
                  <div>
                    <h4 className="font-bold text-sm sm:text-base">
                      Please complete all required fields
                    </h4>
                    <p className="text-xs sm:text-sm text-red-700 mt-1">
                      There are {Object.keys(errors).length} field(s) that need your attention.
                      Please review the highlighted areas below.
                    </p>
                  </div>
                </div>
              )}

              {/* ------------------------------------------------------------ */}
              {/* SECTION 1: BASIC INFORMATION                                */}
              {/* ------------------------------------------------------------ */}
              <div className="bg-white rounded-3xl p-6 sm:p-8 md:p-10 border border-slate-200/90 shadow-sm">
                <div className="flex items-start gap-3.5 pb-4 mb-6 border-b border-slate-100">
                  <span className="w-8 h-8 rounded-xl bg-red-100 text-[var(--red)] font-extrabold flex items-center justify-center text-sm flex-shrink-0 -mt-0.5">
                    1
                  </span>
                  <div className="min-w-0 flex-1">
                    <h2 className="text-lg sm:text-xl font-extrabold text-[var(--ink)] leading-snug !m-0">
                      Basic Information
                    </h2>
                    <p className="text-xs text-[var(--mut)] mt-1 !m-0">
                      Personal and contact details of the principal applicant
                    </p>
                  </div>
                </div>

                <div className="space-y-6">
                  {/* Full Name */}
                  <div id="field-firstName">
                    <label className="block text-xs font-bold text-slate-700 mb-2 uppercase tracking-wider">
                      Full Name <span className="text-[var(--red)]">*</span>
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <input
                          type="text"
                          placeholder="First Name"
                          value={firstName}
                          onChange={(e) => {
                            setFirstName(e.target.value);
                            if (errors.firstName) setErrors({ ...errors, firstName: "" });
                          }}
                          className={`w-full px-4 py-3 rounded-xl border bg-slate-50/50 text-[var(--ink)] text-sm transition-all focus:bg-white focus:outline-none ${
                            errors.firstName
                              ? "border-red-500 ring-2 ring-red-200 bg-red-50/30"
                              : "border-slate-200 focus:border-[var(--red)] focus:ring-2 focus:ring-[var(--red)]/20"
                          }`}
                        />
                        {errors.firstName && (
                          <p className="text-xs text-red-600 mt-1 font-semibold">
                            {errors.firstName}
                          </p>
                        )}
                        <span className="text-[11px] text-slate-400 mt-0.5 block">First Name</span>
                      </div>
                      <div>
                        <input
                          type="text"
                          placeholder="Last Name"
                          value={lastName}
                          onChange={(e) => {
                            setLastName(e.target.value);
                            if (errors.lastName) setErrors({ ...errors, lastName: "" });
                          }}
                          className={`w-full px-4 py-3 rounded-xl border bg-slate-50/50 text-[var(--ink)] text-sm transition-all focus:bg-white focus:outline-none ${
                            errors.lastName
                              ? "border-red-500 ring-2 ring-red-200 bg-red-50/30"
                              : "border-slate-200 focus:border-[var(--red)] focus:ring-2 focus:ring-[var(--red)]/20"
                          }`}
                        />
                        {errors.lastName && (
                          <p className="text-xs text-red-600 mt-1 font-semibold">
                            {errors.lastName}
                          </p>
                        )}
                        <span className="text-[11px] text-slate-400 mt-0.5 block">Last Name</span>
                      </div>
                    </div>
                  </div>

                  {/* Address */}
                  <div id="field-streetAddress1">
                    <label className="block text-xs font-bold text-slate-700 mb-2 uppercase tracking-wider">
                      Residential Address <span className="text-[var(--red)]">*</span>
                    </label>
                    <div className="space-y-3">
                      <div>
                        <input
                          type="text"
                          placeholder="Street Address Line 1"
                          maxLength={100}
                          value={streetAddress1}
                          onChange={(e) => {
                            setStreetAddress1(e.target.value);
                            if (errors.streetAddress1) setErrors({ ...errors, streetAddress1: "" });
                          }}
                          className={`w-full px-4 py-3 rounded-xl border bg-slate-50/50 text-[var(--ink)] text-sm transition-all focus:bg-white focus:outline-none ${
                            errors.streetAddress1
                              ? "border-red-500 ring-2 ring-red-200 bg-red-50/30"
                              : "border-slate-200 focus:border-[var(--red)] focus:ring-2 focus:ring-[var(--red)]/20"
                          }`}
                        />
                        {errors.streetAddress1 && (
                          <p className="text-xs text-red-600 mt-1 font-semibold">
                            {errors.streetAddress1}
                          </p>
                        )}
                        <span className="text-[11px] text-slate-400 mt-0.5 block">Street Address</span>
                      </div>
                      <div>
                        <input
                          type="text"
                          placeholder="Street Address Line 2 (Apartment, suite, unit, building)"
                          maxLength={100}
                          value={streetAddress2}
                          onChange={(e) => setStreetAddress2(e.target.value)}
                          className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/50 text-[var(--ink)] text-sm transition-all focus:bg-white focus:border-[var(--red)] focus:outline-none focus:ring-2 focus:ring-[var(--red)]/20"
                        />
                        <span className="text-[11px] text-slate-400 mt-0.5 block">
                          Street Address Line 2 (Optional)
                        </span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <div id="field-city">
                          <input
                            type="text"
                            placeholder="City"
                            maxLength={60}
                            value={city}
                            onChange={(e) => {
                              setCity(e.target.value);
                              if (errors.city) setErrors({ ...errors, city: "" });
                            }}
                            className={`w-full px-4 py-3 rounded-xl border bg-slate-50/50 text-[var(--ink)] text-sm transition-all focus:bg-white focus:outline-none ${
                              errors.city
                                ? "border-red-500 ring-2 ring-red-200"
                                : "border-slate-200 focus:border-[var(--red)] focus:ring-2 focus:ring-[var(--red)]/20"
                            }`}
                          />
                          {errors.city && (
                            <p className="text-xs text-red-600 mt-1 font-semibold">{errors.city}</p>
                          )}
                          <span className="text-[11px] text-slate-400 mt-0.5 block">City</span>
                        </div>

                        <div id="field-stateProvince">
                          <input
                            type="text"
                            placeholder="State / Province"
                            maxLength={60}
                            value={stateProvince}
                            onChange={(e) => {
                              setStateProvince(e.target.value);
                              if (errors.stateProvince)
                                setErrors({ ...errors, stateProvince: "" });
                            }}
                            className={`w-full px-4 py-3 rounded-xl border bg-slate-50/50 text-[var(--ink)] text-sm transition-all focus:bg-white focus:outline-none ${
                              errors.stateProvince
                                ? "border-red-500 ring-2 ring-red-200"
                                : "border-slate-200 focus:border-[var(--red)] focus:ring-2 focus:ring-[var(--red)]/20"
                            }`}
                          />
                          {errors.stateProvince && (
                            <p className="text-xs text-red-600 mt-1 font-semibold">
                              {errors.stateProvince}
                            </p>
                          )}
                          <span className="text-[11px] text-slate-400 mt-0.5 block">
                            State / Province
                          </span>
                        </div>

                        <div id="field-postalCode">
                          <input
                            type="text"
                            placeholder="Postal / Zip Code"
                            maxLength={20}
                            value={postalCode}
                            onChange={(e) => {
                              setPostalCode(e.target.value);
                              if (errors.postalCode) setErrors({ ...errors, postalCode: "" });
                            }}
                            className={`w-full px-4 py-3 rounded-xl border bg-slate-50/50 text-[var(--ink)] text-sm transition-all focus:bg-white focus:outline-none ${
                              errors.postalCode
                                ? "border-red-500 ring-2 ring-red-200"
                                : "border-slate-200 focus:border-[var(--red)] focus:ring-2 focus:ring-[var(--red)]/20"
                            }`}
                          />
                          {errors.postalCode && (
                            <p className="text-xs text-red-600 mt-1 font-semibold">
                              {errors.postalCode}
                            </p>
                          )}
                          <span className="text-[11px] text-slate-400 mt-0.5 block">
                            Postal / Zip Code
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Phone & Email */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div id="field-cellPhone">
                      <label className="block text-xs font-bold text-slate-700 mb-2 uppercase tracking-wider">
                        Cell phone (WhatsApp) <span className="text-[var(--red)]">*</span>
                      </label>
                      <div className="flex gap-2">
                        <CustomSelect
                          value={cellPhoneCode}
                          onChange={setCellPhoneCode}
                          compact={true}
                          options={[
                            { value: "+92", label: "+92 (PK)" },
                            { value: "+91", label: "+91 (IN)" },
                            { value: "+880", label: "+880 (BD)" },
                            { value: "+971", label: "+971 (AE)" },
                            { value: "+966", label: "+966 (SA)" },
                            { value: "+1", label: "+1 (CA/US)" },
                            { value: "+44", label: "+44 (UK)" },
                            { value: "+61", label: "+61 (AU)" },
                            { value: "+977", label: "+977 (NP)" },
                            { value: "+94", label: "+94 (LK)" },
                            { value: "+63", label: "+63 (PH)" },
                          ]}
                        />
                        <input
                          type="tel"
                          placeholder="300 1234567"
                          value={cellPhone}
                          onChange={(e) => {
                            setCellPhone(e.target.value);
                            if (errors.cellPhone) setErrors({ ...errors, cellPhone: "" });
                          }}
                          className={`flex-1 px-4 py-3 rounded-xl border bg-slate-50/50 text-[var(--ink)] text-sm transition-all focus:bg-white focus:outline-none ${
                            errors.cellPhone
                              ? "border-red-500 ring-2 ring-red-200 bg-red-50/30"
                              : "border-slate-200 focus:border-[var(--red)] focus:ring-2 focus:ring-[var(--red)]/20"
                          }`}
                        />
                      </div>
                      {errors.cellPhone && (
                        <p className="text-xs text-red-600 mt-1 font-semibold">
                          {errors.cellPhone}
                        </p>
                      )}
                      <span className="text-[11px] text-slate-400 mt-0.5 block">
                        Mobile number with WhatsApp for instant assessment notifications
                      </span>
                    </div>

                    <div id="field-email">
                      <label className="block text-xs font-bold text-slate-700 mb-2 uppercase tracking-wider">
                        Email Address <span className="text-[var(--red)]">*</span>
                      </label>
                      <input
                        type="email"
                        placeholder="example@example.com"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (errors.email) setErrors({ ...errors, email: "" });
                        }}
                        className={`w-full px-4 py-3 rounded-xl border bg-slate-50/50 text-[var(--ink)] text-sm transition-all focus:bg-white focus:outline-none ${
                          errors.email
                            ? "border-red-500 ring-2 ring-red-200 bg-red-50/30"
                            : "border-slate-200 focus:border-[var(--red)] focus:ring-2 focus:ring-[var(--red)]/20"
                        }`}
                      />
                      {errors.email && (
                        <p className="text-xs text-red-600 mt-1 font-semibold">{errors.email}</p>
                      )}
                      <span className="text-[11px] text-slate-400 mt-0.5 block">
                        Official assessment report will be delivered here
                      </span>
                    </div>
                  </div>

                  {/* DOB, Years of Study, Marital Status */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div id="field-dob">
                      <label className="block text-xs font-bold text-slate-700 mb-2 uppercase tracking-wider">
                        Your Date of Birth <span className="text-[var(--red)]">*</span>
                      </label>
                      <input
                        type="date"
                        value={dob}
                        max={new Date().toISOString().split("T")[0]}
                        onChange={(e) => {
                          setDob(e.target.value);
                          if (errors.dob) setErrors({ ...errors, dob: "" });
                        }}
                        className={`w-full px-4 py-3 rounded-xl border bg-slate-50/50 text-[var(--ink)] text-sm transition-all focus:bg-white focus:outline-none ${
                          errors.dob
                            ? "border-red-500 ring-2 ring-red-200 bg-red-50/30"
                            : "border-slate-200 focus:border-[var(--red)] focus:ring-2 focus:ring-[var(--red)]/20"
                        }`}
                      />
                      {errors.dob && (
                        <p className="text-xs text-red-600 mt-1 font-semibold">{errors.dob}</p>
                      )}
                      <span className="text-[11px] text-slate-400 mt-0.5 block">
                        Used to calculate CRS Age Points
                      </span>
                    </div>

                    <div id="field-yearsOfStudy">
                      <label className="block text-xs font-bold text-slate-700 mb-2 uppercase tracking-wider">
                        Total # of years of study <span className="text-[var(--red)]">*</span>
                      </label>
                      <input
                        type="number"
                        min="1"
                        max="35"
                        placeholder="e.g. 16 or 18"
                        value={yearsOfStudy}
                        onChange={(e) => {
                          setYearsOfStudy(e.target.value);
                          if (errors.yearsOfStudy) setErrors({ ...errors, yearsOfStudy: "" });
                        }}
                        className={`w-full px-4 py-3 rounded-xl border bg-slate-50/50 text-[var(--ink)] text-sm transition-all focus:bg-white focus:outline-none ${
                          errors.yearsOfStudy
                            ? "border-red-500 ring-2 ring-red-200 bg-red-50/30"
                            : "border-slate-200 focus:border-[var(--red)] focus:ring-2 focus:ring-[var(--red)]/20"
                        }`}
                      />
                      {errors.yearsOfStudy && (
                        <p className="text-xs text-red-600 mt-1 font-semibold">
                          {errors.yearsOfStudy}
                        </p>
                      )}
                      <span className="text-[11px] text-slate-400 mt-0.5 block">
                        Total completed years of formal education
                      </span>
                    </div>

                    <div id="field-maritalStatus">
                      <label className="block text-xs font-bold text-slate-700 mb-2 uppercase tracking-wider">
                        Marital Status <span className="text-[var(--red)]">*</span>
                      </label>
                      <CustomSelect
                        value={maritalStatus}
                        onChange={(val) => {
                          setMaritalStatus(val);
                          if (errors.maritalStatus) setErrors({ ...errors, maritalStatus: "" });
                        }}
                        placeholder="Please Select Marital Status"
                        options={[
                          { value: "Single", label: "Single" },
                          { value: "Married", label: "Married" },
                          { value: "Divorced", label: "Divorced" },
                          { value: "Widowed", label: "Widowed" },
                          { value: "Common-Law", label: "Common-Law Partner" },
                        ]}
                      />
                      {errors.maritalStatus && (
                        <p className="text-xs text-red-600 mt-1 font-semibold">
                          {errors.maritalStatus}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Preferred Appointment Date */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase tracking-wider">
                      Preferred Date for appointment with Canadian team (Optional)
                    </label>
                    <input
                      type="date"
                      value={preferredAppointmentDate}
                      min={new Date().toISOString().split("T")[0]}
                      onChange={(e) => setPreferredAppointmentDate(e.target.value)}
                      className="w-full sm:w-1/2 px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/50 text-[var(--ink)] text-sm focus:bg-white focus:outline-none focus:border-[var(--red)] focus:ring-2 focus:ring-[var(--red)]/20"
                    />
                    <span className="text-[11px] text-slate-400 mt-0.5 block">
                      Desired consultation interview date with Toronto/Calgary RCIC
                    </span>
                  </div>
                </div>
              </div>

              {/* ------------------------------------------------------------ */}
              {/* SECTION 2: EDUCATION                                         */}
              {/* ------------------------------------------------------------ */}
              <div className="bg-white rounded-3xl p-6 sm:p-8 md:p-10 border border-slate-200/90 shadow-sm">
                <div className="flex items-start gap-3.5 pb-4 mb-6 border-b border-slate-100">
                  <span className="w-8 h-8 rounded-xl bg-red-100 text-[var(--red)] font-extrabold flex items-center justify-center text-sm flex-shrink-0 -mt-0.5">
                    2
                  </span>
                  <div className="min-w-0 flex-1">
                    <h2 className="text-lg sm:text-xl font-extrabold text-[var(--ink)] leading-snug !m-0">
                      Education
                    </h2>
                    <p className="text-xs text-[var(--mut)] mt-1 !m-0">
                      Degrees, diplomas, and institution credentials for ECA assessment
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div id="field-educationalQualification">
                    <label className="block text-xs font-bold text-slate-700 mb-2 uppercase tracking-wider">
                      Educational Qualification <span className="text-[var(--red)]">*</span>
                    </label>
                    <CustomSelect
                      value={educationalQualification}
                      onChange={(val) => {
                        setEducationalQualification(val);
                        if (errors.educationalQualification)
                          setErrors({ ...errors, educationalQualification: "" });
                      }}
                      placeholder="Please Select Qualification"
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
                        { value: "Diploma", label: "Diploma (2 or 3 years)" },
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

                  <div id="field-institutionName">
                    <label className="block text-xs font-bold text-slate-700 mb-2 uppercase tracking-wider">
                      Name of Institution <span className="text-[var(--red)]">*</span>
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. University of the Punjab / NUST / University of Toronto"
                      value={institutionName}
                      onChange={(e) => {
                        setInstitutionName(e.target.value);
                        if (errors.institutionName)
                          setErrors({ ...errors, institutionName: "" });
                      }}
                      className={`w-full px-4 py-3 rounded-xl border bg-slate-50/50 text-[var(--ink)] text-sm transition-all focus:bg-white focus:outline-none ${
                        errors.institutionName
                          ? "border-red-500 ring-2 ring-red-200 bg-red-50/30"
                          : "border-slate-200 focus:border-[var(--red)] focus:ring-2 focus:ring-[var(--red)]/20"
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

              {/* ------------------------------------------------------------ */}
              {/* SECTION 3: PROFESSIONAL BACKGROUND & CV                      */}
              {/* ------------------------------------------------------------ */}
              <div className="bg-white rounded-3xl p-6 sm:p-8 md:p-10 border border-slate-200/90 shadow-sm">
                <div className="flex items-start gap-3.5 pb-4 mb-6 border-b border-slate-100">
                  <span className="w-8 h-8 rounded-xl bg-red-100 text-[var(--red)] font-extrabold flex items-center justify-center text-sm flex-shrink-0 -mt-0.5">
                    3
                  </span>
                  <div className="min-w-0 flex-1">
                    <h2 className="text-lg sm:text-xl font-extrabold text-[var(--ink)] leading-snug !m-0">
                      Professional Background
                    </h2>
                    <p className="text-xs text-[var(--mut)] mt-1 !m-0">
                      Skilled work history, National Occupational Classification (NOC), and CV upload
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-6">
                  <div id="field-profession">
                    <label className="block text-xs font-bold text-slate-700 mb-2 uppercase tracking-wider">
                      What is your profession <span className="text-[var(--red)]">*</span>
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Software Developer / Electrical Engineer / Accountant"
                      value={profession}
                      onChange={(e) => {
                        setProfession(e.target.value);
                        if (errors.profession) setErrors({ ...errors, profession: "" });
                      }}
                      className={`w-full px-4 py-3 rounded-xl border bg-slate-50/50 text-[var(--ink)] text-sm transition-all focus:bg-white focus:outline-none ${
                        errors.profession
                          ? "border-red-500 ring-2 ring-red-200 bg-red-50/30"
                          : "border-slate-200 focus:border-[var(--red)] focus:ring-2 focus:ring-[var(--red)]/20"
                      }`}
                    />
                    {errors.profession && (
                      <p className="text-xs text-red-600 mt-1 font-semibold">
                        {errors.profession}
                      </p>
                    )}
                  </div>

                  <div id="field-yearsOfExperience">
                    <label className="block text-xs font-bold text-slate-700 mb-2 uppercase tracking-wider">
                      # of years of experience <span className="text-[var(--red)]">*</span>
                    </label>
                    <CustomSelect
                      value={yearsOfExperience}
                      onChange={(val) => {
                        setYearsOfExperience(val);
                        if (errors.yearsOfExperience)
                          setErrors({ ...errors, yearsOfExperience: "" });
                      }}
                      placeholder="Please Select Experience"
                      options={[
                        {
                          value: "Less than 1 year  Masters Degree ",
                          label: "Less than 1 year (Masters Degree)",
                        },
                        { value: " 1 year", label: "1 year" },
                        { value: " 2 year  ", label: "2 years" },
                        { value: " 3 year", label: "3 years (High CRS)" },
                        { value: " 4 year  ", label: "4 years" },
                        { value: " 5 year", label: "5 years" },
                        {
                          value: " 6 years or more ",
                          label: "6 years or more (Max FSW points)",
                        },
                      ]}
                    />
                    {errors.yearsOfExperience && (
                      <p className="text-xs text-red-600 mt-1 font-semibold">
                        {errors.yearsOfExperience}
                      </p>
                    )}
                  </div>
                </div>

                {/* CV File Upload Box */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-2 uppercase tracking-wider">
                    Upload your CV (doc, docx, pdf or txt files)
                  </label>
                  <p className="text-xs text-[var(--mut)] mb-3">
                    A current CV will help our RCIC team make an accurate assessment of your NOC TEER category.
                  </p>

                  <div className="border-2 border-dashed border-slate-300 hover:border-[var(--red)]/60 rounded-2xl p-6 text-center bg-slate-50/40 hover:bg-red-50/10 transition-colors">
                    {cvFile ? (
                      <div className="flex items-center justify-between bg-white p-3.5 rounded-xl border border-slate-200 max-w-md mx-auto shadow-xs">
                        <div className="flex items-center gap-3 overflow-hidden text-left">
                          <span className="text-2xl flex-shrink-0">📄</span>
                          <div className="overflow-hidden">
                            <p className="text-xs font-bold text-[var(--ink)] truncate">
                              {cvFile.name}
                            </p>
                            <p className="text-[11px] text-slate-400">
                              {(cvFile.size / (1024 * 1024)).toFixed(2)} MB
                            </p>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={removeFile}
                          className="text-xs font-bold text-red-600 hover:text-red-800 bg-red-50 hover:bg-red-100 px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
                        >
                          Remove
                        </button>
                      </div>
                    ) : (
                      <div>
                        <input
                          ref={fileInputRef}
                          type="file"
                          id="cv-upload-input"
                          accept=".pdf,.doc,.docx,.txt"
                          onChange={handleFileChange}
                          className="hidden"
                        />
                        <label
                          htmlFor="cv-upload-input"
                          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[var(--ink)] hover:bg-slate-800 text-white font-bold text-xs shadow-sm cursor-pointer transition-all"
                        >
                          <span>📁 Browse Files</span>
                        </label>
                        <p className="text-xs text-slate-500 mt-2">
                          or drag & drop your CV file here (PDF, DOC, DOCX up to 10MB)
                        </p>
                      </div>
                    )}
                    {cvError && (
                      <p className="text-xs text-red-600 mt-2 font-semibold">{cvError}</p>
                    )}
                  </div>
                </div>
              </div>

              {/* ------------------------------------------------------------ */}
              {/* SECTION 4: LANGUAGE SKILLS (IELTS Matrix)                    */}
              {/* ------------------------------------------------------------ */}
              <div className="bg-white rounded-3xl p-6 sm:p-8 md:p-10 border border-slate-200/90 shadow-sm">
                <div className="flex items-start gap-3.5 pb-4 mb-6 border-b border-slate-100">
                  <span className="w-8 h-8 rounded-xl bg-red-100 text-[var(--red)] font-extrabold flex items-center justify-center text-sm flex-shrink-0 -mt-0.5">
                    4
                  </span>
                  <div className="min-w-0 flex-1">
                    <h2 className="text-lg sm:text-xl font-extrabold text-[var(--ink)] leading-snug !m-0">
                      Language Skills
                    </h2>
                    <p className="text-xs text-[var(--mut)] mt-1 !m-0">
                      IELTS General, CELPIP, or PTE Core band scores for Canadian Language Benchmark (CLB)
                    </p>
                  </div>
                </div>

                <div className="mb-6" id="field-appearedInIelts">
                  <label className="block text-xs font-bold text-slate-700 mb-2 uppercase tracking-wider">
                    Have you appeared in an IELTS / Language test? <span className="text-[var(--red)]">*</span>
                  </label>
                  <div className="flex gap-4">
                    {["Yes", "No"].map((option) => (
                      <label
                        key={option}
                        className={`flex items-center gap-2 px-5 py-2.5 rounded-xl border text-sm font-bold cursor-pointer transition-all ${
                          appearedInIelts === option
                            ? "bg-red-50 border-[var(--red)] text-[var(--red)] shadow-xs"
                            : "border-slate-200 bg-white hover:border-slate-300 text-slate-700"
                        }`}
                      >
                        <input
                          type="radio"
                          name="appearedInIelts"
                          value={option}
                          checked={appearedInIelts === option}
                          onChange={(e) => {
                            setAppearedInIelts(e.target.value);
                            if (errors.appearedInIelts)
                              setErrors({ ...errors, appearedInIelts: "" });
                          }}
                          className="accent-[var(--red)]"
                        />
                        <span>{option}</span>
                      </label>
                    ))}
                  </div>
                  {errors.appearedInIelts && (
                    <p className="text-xs text-red-600 mt-1 font-semibold">
                      {errors.appearedInIelts}
                    </p>
                  )}
                </div>

                {/* Interactive IELTS Score Matrix Table */}
                <div className="mt-6" id="field-ieltsReading">
                  <label className="block text-xs font-bold text-slate-700 mb-1 uppercase tracking-wider">
                    Your IELTS Score / Expected IELTS Score (if not appeared yet) <span className="text-[var(--red)]">*</span>
                  </label>
                  <p className="text-xs text-[var(--mut)] mb-4">
                    Select your actual or anticipated band score across all four language abilities:
                  </p>

                  <div className="overflow-x-auto border border-slate-200 rounded-2xl bg-white shadow-xs">
                    <table className="w-full text-xs text-center border-collapse min-w-[580px]">
                      <thead>
                        <tr className="bg-slate-100 text-slate-700 font-bold border-b border-slate-200">
                          <th className="py-3 px-4 text-left font-extrabold text-[var(--ink)]">
                            Module
                          </th>
                          {ieltsBandOptions.map((b) => (
                            <th key={b.val} className="py-3 px-2 font-bold">
                              {b.label}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {/* Reading Row */}
                        <tr className="hover:bg-slate-50/60 transition-colors">
                          <td className="py-3.5 px-4 text-left font-bold text-slate-800">
                            Reading
                          </td>
                          {ieltsBandOptions.map((b) => (
                            <td key={b.val} className="py-3 px-2">
                              <label className="flex items-center justify-center cursor-pointer p-1">
                                <input
                                  type="radio"
                                  name="ieltsReading"
                                  value={b.val}
                                  checked={ieltsReading === b.val}
                                  onChange={(e) => {
                                    setIeltsReading(e.target.value);
                                    if (errors.ieltsReading)
                                      setErrors({ ...errors, ieltsReading: "" });
                                  }}
                                  className="w-4 h-4 accent-[var(--red)] cursor-pointer"
                                />
                              </label>
                            </td>
                          ))}
                        </tr>

                        {/* Writing Row */}
                        <tr className="hover:bg-slate-50/60 transition-colors">
                          <td className="py-3.5 px-4 text-left font-bold text-slate-800">
                            Writing
                          </td>
                          {ieltsBandOptions.map((b) => (
                            <td key={b.val} className="py-3 px-2">
                              <label className="flex items-center justify-center cursor-pointer p-1">
                                <input
                                  type="radio"
                                  name="ieltsWriting"
                                  value={b.val}
                                  checked={ieltsWriting === b.val}
                                  onChange={(e) => {
                                    setIeltsWriting(e.target.value);
                                    if (errors.ieltsWriting)
                                      setErrors({ ...errors, ieltsWriting: "" });
                                  }}
                                  className="w-4 h-4 accent-[var(--red)] cursor-pointer"
                                />
                              </label>
                            </td>
                          ))}
                        </tr>

                        {/* Speaking Row */}
                        <tr className="hover:bg-slate-50/60 transition-colors">
                          <td className="py-3.5 px-4 text-left font-bold text-slate-800">
                            Speaking
                          </td>
                          {ieltsBandOptions.map((b) => (
                            <td key={b.val} className="py-3 px-2">
                              <label className="flex items-center justify-center cursor-pointer p-1">
                                <input
                                  type="radio"
                                  name="ieltsSpeaking"
                                  value={b.val}
                                  checked={ieltsSpeaking === b.val}
                                  onChange={(e) => {
                                    setIeltsSpeaking(e.target.value);
                                    if (errors.ieltsSpeaking)
                                      setErrors({ ...errors, ieltsSpeaking: "" });
                                  }}
                                  className="w-4 h-4 accent-[var(--red)] cursor-pointer"
                                />
                              </label>
                            </td>
                          ))}
                        </tr>

                        {/* Listening Row */}
                        <tr className="hover:bg-slate-50/60 transition-colors">
                          <td className="py-3.5 px-4 text-left font-bold text-slate-800">
                            Listening
                          </td>
                          {ieltsBandOptions.map((b) => (
                            <td key={b.val} className="py-3 px-2">
                              <label className="flex items-center justify-center cursor-pointer p-1">
                                <input
                                  type="radio"
                                  name="ieltsListening"
                                  value={b.val}
                                  checked={ieltsListening === b.val}
                                  onChange={(e) => {
                                    setIeltsListening(e.target.value);
                                    if (errors.ieltsListening)
                                      setErrors({ ...errors, ieltsListening: "" });
                                  }}
                                  className="w-4 h-4 accent-[var(--red)] cursor-pointer"
                                />
                              </label>
                            </td>
                          ))}
                        </tr>
                      </tbody>
                    </table>
                  </div>

                  {(errors.ieltsReading ||
                    errors.ieltsWriting ||
                    errors.ieltsSpeaking ||
                    errors.ieltsListening) && (
                    <p className="text-xs text-red-600 mt-2 font-semibold">
                      Please select score bands for all four abilities (Reading, Writing, Speaking, Listening).
                    </p>
                  )}
                </div>
              </div>

              {/* ------------------------------------------------------------ */}
              {/* SECTION 5: FAMILY MEMBERS                                    */}
              {/* ------------------------------------------------------------ */}
              <div className="bg-white rounded-3xl p-6 sm:p-8 md:p-10 border border-slate-200/90 shadow-sm">
                <div className="flex items-start gap-3.5 pb-4 mb-6 border-b border-slate-100">
                  <span className="w-8 h-8 rounded-xl bg-red-100 text-[var(--red)] font-extrabold flex items-center justify-center text-sm flex-shrink-0 -mt-0.5">
                    5
                  </span>
                  <div className="min-w-0 flex-1">
                    <h2 className="text-lg sm:text-xl font-extrabold text-[var(--ink)] leading-snug !m-0">
                      Family Members
                    </h2>
                    <p className="text-xs text-[var(--mut)] mt-1 !m-0">
                      Spouse / partner details and dependent children under Canadian immigration rules
                    </p>
                  </div>
                </div>

                <div className="space-y-5">
                  {/* Spouse Name & Profession */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-2 uppercase tracking-wider">
                        Name of Spouse (if applicable)
                      </label>
                      <div className="grid grid-cols-2 gap-2">
                        <input
                          type="text"
                          placeholder="First Name"
                          value={spouseFirstName}
                          onChange={(e) => setSpouseFirstName(e.target.value)}
                          className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/50 text-[var(--ink)] text-sm focus:bg-white focus:outline-none focus:border-[var(--red)]"
                        />
                        <input
                          type="text"
                          placeholder="Last Name"
                          value={spouseLastName}
                          onChange={(e) => setSpouseLastName(e.target.value)}
                          className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/50 text-[var(--ink)] text-sm focus:bg-white focus:outline-none focus:border-[var(--red)]"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-2 uppercase tracking-wider">
                        What is your Spouse&apos;s profession
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Teacher / Doctor / Homemaker"
                        value={spouseProfession}
                        onChange={(e) => setSpouseProfession(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/50 text-[var(--ink)] text-sm focus:bg-white focus:outline-none focus:border-[var(--red)]"
                      />
                    </div>
                  </div>

                  {/* Number of Kids */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-2 uppercase tracking-wider">
                        Number of Kids 21 years or younger
                      </label>
                      <CustomSelect
                        value={kidsUnder21}
                        onChange={setKidsUnder21}
                        options={[
                          { value: "0", label: "0 (None)" },
                          { value: "1", label: "1" },
                          { value: "2", label: "2" },
                          { value: "3", label: "3" },
                          { value: "4", label: "4" },
                          { value: "5", label: "5" },
                          { value: "6", label: "6" },
                          { value: "7", label: "7 or more" },
                        ]}
                      />
                      <span className="text-[11px] text-slate-400 mt-1 block">
                        Eligible as dependent children under IRCC guidelines
                      </span>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-2 uppercase tracking-wider">
                        Number of Kids 22 years or older
                      </label>
                      <CustomSelect
                        value={kidsOver22}
                        onChange={setKidsOver22}
                        options={[
                          { value: "0", label: "0 (None)" },
                          { value: "1", label: "1" },
                          { value: "2", label: "2" },
                          { value: "3", label: "3" },
                          { value: "4", label: "4" },
                          { value: "5", label: "5" },
                          { value: "6", label: "6" },
                          { value: "7", label: "7 or more" },
                        ]}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* ------------------------------------------------------------ */}
              {/* SECTION 6: RELATIONSHIPS & JOB OFFER IN CANADA               */}
              {/* ------------------------------------------------------------ */}
              <div className="bg-white rounded-3xl p-6 sm:p-8 md:p-10 border border-slate-200/90 shadow-sm">
                <div className="flex items-start gap-3.5 pb-4 mb-6 border-b border-slate-100">
                  <span className="w-8 h-8 rounded-xl bg-red-100 text-[var(--red)] font-extrabold flex items-center justify-center text-sm flex-shrink-0 -mt-0.5">
                    6
                  </span>
                  <div className="min-w-0 flex-1">
                    <h2 className="text-lg sm:text-xl font-extrabold text-[var(--ink)] leading-snug !m-0">
                      Relationship in Canada & Job Offer
                    </h2>
                    <p className="text-xs text-[var(--mut)] mt-1 !m-0">
                      Family connections (15 CRS points) and Canadian employment offers
                    </p>
                  </div>
                </div>

                <div className="space-y-6">
                  {/* Relatives in Canada Radio */}
                  <div id="field-hasRelativesInCanada">
                    <label className="block text-xs font-bold text-slate-700 mb-2 uppercase tracking-wider">
                      Do you have relatives in Canada? <span className="text-[var(--red)]">*</span>
                    </label>
                    <div className="flex gap-4">
                      {["yes", "No"].map((option) => (
                        <label
                          key={option}
                          className={`flex items-center gap-2 px-5 py-2.5 rounded-xl border text-sm font-bold cursor-pointer transition-all ${
                            hasRelativesInCanada === option
                              ? "bg-red-50 border-[var(--red)] text-[var(--red)] shadow-xs"
                              : "border-slate-200 bg-white hover:border-slate-300 text-slate-700"
                          }`}
                        >
                          <input
                            type="radio"
                            name="hasRelativesInCanada"
                            value={option}
                            checked={hasRelativesInCanada === option}
                            onChange={(e) => {
                              setHasRelativesInCanada(e.target.value);
                              if (errors.hasRelativesInCanada)
                                setErrors({ ...errors, hasRelativesInCanada: "" });
                            }}
                            className="accent-[var(--red)]"
                          />
                          <span>{option === "yes" ? "Yes" : "No"}</span>
                        </label>
                      ))}
                    </div>
                    {errors.hasRelativesInCanada && (
                      <p className="text-xs text-red-600 mt-1 font-semibold">
                        {errors.hasRelativesInCanada}
                      </p>
                    )}
                  </div>

                  {/* Conditional Relatives Details */}
                  {hasRelativesInCanada === "yes" && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 rounded-2xl bg-red-50/40 border border-red-200/60 animate-fade-in">
                      <div id="field-relativeRelationship">
                        <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase tracking-wider">
                          Relationship with Canadian relative <span className="text-[var(--red)]">*</span>
                        </label>
                        <input
                          type="text"
                          placeholder="e.g. Brother, Sister, Aunt, Uncle, Parent"
                          value={relativeRelationship}
                          onChange={(e) => {
                            setRelativeRelationship(e.target.value);
                            if (errors.relativeRelationship)
                              setErrors({ ...errors, relativeRelationship: "" });
                          }}
                          className={`w-full px-4 py-3 rounded-xl border bg-white text-[var(--ink)] text-sm transition-all focus:outline-none ${
                            errors.relativeRelationship
                              ? "border-red-500 ring-2 ring-red-200"
                              : "border-slate-200 focus:border-[var(--red)]"
                          }`}
                        />
                        {errors.relativeRelationship && (
                          <p className="text-xs text-red-600 mt-1 font-semibold">
                            {errors.relativeRelationship}
                          </p>
                        )}
                      </div>

                      <div id="field-relativeLocation">
                        <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase tracking-wider">
                          Where in Canada do your relatives reside? <span className="text-[var(--red)]">*</span>
                        </label>
                        <input
                          type="text"
                          placeholder="e.g. Calgary, Alberta / Toronto, Ontario"
                          value={relativeLocation}
                          onChange={(e) => {
                            setRelativeLocation(e.target.value);
                            if (errors.relativeLocation)
                              setErrors({ ...errors, relativeLocation: "" });
                          }}
                          className={`w-full px-4 py-3 rounded-xl border bg-white text-[var(--ink)] text-sm transition-all focus:outline-none ${
                            errors.relativeLocation
                              ? "border-red-500 ring-2 ring-red-200"
                              : "border-slate-200 focus:border-[var(--red)]"
                          }`}
                        />
                        {errors.relativeLocation && (
                          <p className="text-xs text-red-600 mt-1 font-semibold">
                            {errors.relativeLocation}
                          </p>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Job Offer in Canada Radio */}
                  <div id="field-hasJobOffer">
                    <label className="block text-xs font-bold text-slate-700 mb-2 uppercase tracking-wider">
                      Do you have a job offer from a Canadian Employer? <span className="text-[var(--red)]">*</span>
                    </label>
                    <div className="flex gap-4">
                      {["yes", "No"].map((option) => (
                        <label
                          key={option}
                          className={`flex items-center gap-2 px-5 py-2.5 rounded-xl border text-sm font-bold cursor-pointer transition-all ${
                            hasJobOffer === option
                              ? "bg-red-50 border-[var(--red)] text-[var(--red)] shadow-xs"
                              : "border-slate-200 bg-white hover:border-slate-300 text-slate-700"
                          }`}
                        >
                          <input
                            type="radio"
                            name="hasJobOffer"
                            value={option}
                            checked={hasJobOffer === option}
                            onChange={(e) => {
                              setHasJobOffer(e.target.value);
                              if (errors.hasJobOffer) setErrors({ ...errors, hasJobOffer: "" });
                            }}
                            className="accent-[var(--red)]"
                          />
                          <span>{option === "yes" ? "Yes" : "No"}</span>
                        </label>
                      ))}
                    </div>
                    {errors.hasJobOffer && (
                      <p className="text-xs text-red-600 mt-1 font-semibold">
                        {errors.hasJobOffer}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* ------------------------------------------------------------ */}
              {/* SECTION 7: SETTLEMENT FUNDS (CAD)                            */}
              {/* ------------------------------------------------------------ */}
              <div className="bg-white rounded-3xl p-6 sm:p-8 md:p-10 border border-slate-200/90 shadow-sm">
                <div className="flex items-start gap-3.5 pb-4 mb-6 border-b border-slate-100">
                  <span className="w-8 h-8 rounded-xl bg-red-100 text-[var(--red)] font-extrabold flex items-center justify-center text-sm flex-shrink-0 -mt-0.5">
                    7
                  </span>
                  <div className="min-w-0 flex-1">
                    <h2 className="text-lg sm:text-xl font-extrabold text-[var(--ink)] leading-snug !m-0">
                      Settlement Funds (Canadian Dollars)
                    </h2>
                    <p className="text-xs text-[var(--mut)] mt-1 !m-0">
                      IRCC mandatory proof of unencumbered, transferable funds for skilled newcomers
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                  <div id="field-assetsAmount">
                    <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase tracking-wider">
                      a) Total Assets (CAD) <span className="text-[var(--red)]">*</span>
                    </label>
                    <div className="relative">
                      <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 font-bold">
                        $
                      </span>
                      <input
                        type="text"
                        placeholder="e.g. 35,000"
                        value={assetsAmount}
                        onChange={(e) => {
                          handleAssetsChange(e.target.value);
                          if (errors.assetsAmount) setErrors({ ...errors, assetsAmount: "" });
                        }}
                        className={`w-full pl-8 pr-4 py-3 rounded-xl border bg-slate-50/50 text-[var(--ink)] text-sm transition-all focus:bg-white focus:outline-none ${
                          errors.assetsAmount
                            ? "border-red-500 ring-2 ring-red-200"
                            : "border-slate-200 focus:border-[var(--red)] focus:ring-2 focus:ring-[var(--red)]/20"
                        }`}
                      />
                    </div>
                    {errors.assetsAmount && (
                      <p className="text-xs text-red-600 mt-1 font-semibold">
                        {errors.assetsAmount}
                      </p>
                    )}
                    <span className="text-[11px] text-slate-400 mt-1 block">
                      Cash, savings, certificates, shares, real estate
                    </span>
                  </div>

                  <div id="field-liabilitiesAmount">
                    <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase tracking-wider">
                      b) Total Liabilities (CAD)
                    </label>
                    <div className="relative">
                      <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 font-bold">
                        $
                      </span>
                      <input
                        type="text"
                        placeholder="e.g. 5,000"
                        value={liabilitiesAmount}
                        onChange={(e) => {
                          handleLiabilitiesChange(e.target.value);
                          if (errors.liabilitiesAmount) setErrors({ ...errors, liabilitiesAmount: "" });
                        }}
                        className={`w-full pl-8 pr-4 py-3 rounded-xl border bg-slate-50/50 text-[var(--ink)] text-sm transition-all focus:bg-white focus:outline-none ${
                          errors.liabilitiesAmount
                            ? "border-red-500 ring-2 ring-red-200"
                            : "border-slate-200 focus:border-[var(--red)] focus:ring-2 focus:ring-[var(--red)]/20"
                        }`}
                      />
                    </div>
                    {errors.liabilitiesAmount && (
                      <p className="text-xs text-red-600 mt-1 font-semibold">
                        {errors.liabilitiesAmount}
                      </p>
                    )}
                    <span className="text-[11px] text-slate-400 mt-1 block">
                      Outstanding loans, mortgage payments, debts
                    </span>
                  </div>

                  <div id="field-settlementFunds">
                    <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase tracking-wider">
                      c) Net Settlement Funds (CAD)
                    </label>
                    <div className="relative">
                      <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 font-bold">
                        $
                      </span>
                      <input
                        type="text"
                        placeholder="Assets minus liabilities"
                        value={settlementFunds}
                        onChange={(e) => {
                          setSettlementFunds(e.target.value);
                          if (errors.settlementFunds) setErrors({ ...errors, settlementFunds: "" });
                        }}
                        className={`w-full pl-8 pr-4 py-3 rounded-xl border bg-slate-50/50 text-[var(--ink)] text-sm font-semibold transition-all focus:bg-white focus:outline-none ${
                          errors.settlementFunds
                            ? "border-red-500 ring-2 ring-red-200"
                            : "border-slate-200 focus:border-[var(--red)] focus:ring-2 focus:ring-[var(--red)]/20"
                        }`}
                      />
                    </div>
                    {errors.settlementFunds && (
                      <p className="text-xs text-red-600 mt-1 font-semibold">
                        {errors.settlementFunds}
                      </p>
                    )}
                    <span className="text-[11px] text-slate-400 mt-1 block">
                      Available, transferable funds you will bring to Canada
                    </span>
                  </div>
                </div>
              </div>

              {/* ------------------------------------------------------------ */}
              {/* SECTION 8: REFERRAL & COMMENTS                               */}
              {/* ------------------------------------------------------------ */}
              <div className="bg-white rounded-3xl p-6 sm:p-8 md:p-10 border border-slate-200/90 shadow-sm">
                <div className="flex items-start gap-3.5 pb-4 mb-6 border-b border-slate-100">
                  <span className="w-8 h-8 rounded-xl bg-red-100 text-[var(--red)] font-extrabold flex items-center justify-center text-sm flex-shrink-0 -mt-0.5">
                    8
                  </span>
                  <div className="min-w-0 flex-1">
                    <h2 className="text-lg sm:text-xl font-extrabold text-[var(--ink)] leading-snug !m-0">
                      How Did You Hear About Us?
                    </h2>
                    <p className="text-xs text-[var(--mut)] mt-1 !m-0">
                      Select all sources that led you to Suncore Immigration
                    </p>
                  </div>
                </div>

                <div id="field-howDidYouHear" className="mb-6">
                  <label className="block text-xs font-bold text-slate-700 mb-3 uppercase tracking-wider">
                    Source <span className="text-[var(--red)]">*</span>
                  </label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
                    {[
                      "Seminar",
                      "Internet Search (Google, Yahoo etc)",
                      "Newspaper Advertisement",
                      "Facebook -",
                      "Personal Reference",
                      "Telephone",
                      "Youtube",
                      "Website of Immigration Consultants of Canada Regulatory Council (ICCRC / CICC)",
                      "SCIS local office in my country of residence",
                    ].map((src) => {
                      const isChecked = howDidYouHear.includes(src);
                      return (
                        <label
                          key={src}
                          onClick={() => {
                            toggleReferral(src);
                            if (errors.howDidYouHear) setErrors({ ...errors, howDidYouHear: "" });
                          }}
                          className={`flex items-start gap-2.5 p-3 rounded-xl border text-xs font-semibold cursor-pointer select-none transition-all ${
                            isChecked
                              ? "bg-red-50/80 border-[var(--red)] text-[var(--ink)] shadow-xs"
                              : "border-slate-200 hover:border-slate-300 bg-white text-slate-700"
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={isChecked}
                            onChange={() => {}}
                            className="mt-0.5 accent-[var(--red)] w-4 h-4 rounded"
                          />
                          <span>{src}</span>
                        </label>
                      );
                    })}
                  </div>
                  {errors.howDidYouHear && (
                    <p className="text-xs text-red-600 mt-2 font-semibold">
                      {errors.howDidYouHear}
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-5">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-2 uppercase tracking-wider">
                      Name of Person who referred you to us (Optional)
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Existing client / friend name"
                      value={referredByPerson}
                      onChange={(e) => setReferredByPerson(e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/50 text-[var(--ink)] text-sm focus:bg-white focus:outline-none focus:border-[var(--red)]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-2 uppercase tracking-wider">
                    Do you have any comments or further details you wish to share about your case?
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Share specific details about your foreign work experience, license certifications, prior travel, or immigration questions..."
                    value={comments}
                    onChange={(e) => setComments(e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/50 text-[var(--ink)] text-sm focus:bg-white focus:outline-none focus:border-[var(--red)] focus:ring-2 focus:ring-[var(--red)]/20 resize-y"
                  />
                </div>
              </div>

              {/* Submit Action Card */}
              <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 rounded-3xl p-8 sm:p-10 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
                <div>
                  <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-red-400 mb-1">
                    <span>🍁</span>
                    <span>Direct CICC Authorized Review</span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-white">
                    Ready to evaluate your Skilled Worker route?
                  </h3>
                  <p className="text-slate-300 text-xs sm:text-sm mt-1 max-w-lg leading-relaxed">
                    By submitting, your profile will be securely analyzed by our Toronto and Calgary
                    RCIC consultants against Express Entry categories and active Provincial Nominee quotas.
                  </p>
                </div>

                <div className="w-full md:w-auto flex-shrink-0">
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full md:w-auto px-8 py-4 rounded-xl bg-[var(--red)] hover:bg-[var(--red2)] text-white font-extrabold text-sm sm:text-base shadow-xl shadow-red-500/30 hover:shadow-2xl hover:-translate-y-0.5 active:translate-y-0 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    {loading ? (
                      <span>Validating & Submitting...</span>
                    ) : (
                      <>
                        <span>Submit Skilled Worker Assessment</span>
                        <span>&rarr;</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}