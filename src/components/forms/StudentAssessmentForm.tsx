"use client";

import React, { useState, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import CustomSelect from "@/components/ui/CustomSelect";
import { isValidEmail, isValidName, isValidPhone, validateCurrencyAmount, validateInteger } from "@/lib/validation";

interface FormErrors {
  [key: string]: string;
}

const COUNTRIES_LIST = [
  "Pakistan",
  "Canada",
  "United States",
  "United Kingdom",
  "Australia",
  "India",
  "United Arab Emirates",
  "Saudi Arabia",
  "Qatar",
  "Oman",
  "Kuwait",
  "Bahrain",
  "Afghanistan",
  "Albania",
  "Algeria",
  "Argentina",
  "Armenia",
  "Austria",
  "Azerbaijan",
  "Bangladesh",
  "Belarus",
  "Belgium",
  "Bosnia and Herzegovina",
  "Brazil",
  "Bulgaria",
  "Cambodia",
  "Chile",
  "China",
  "Colombia",
  "Croatia",
  "Cyprus",
  "Czech Republic",
  "Denmark",
  "Egypt",
  "Estonia",
  "Ethiopia",
  "Finland",
  "France",
  "Georgia",
  "Germany",
  "Ghana",
  "Greece",
  "Hong Kong",
  "Hungary",
  "Iceland",
  "Indonesia",
  "Iran",
  "Iraq",
  "Ireland",
  "Italy",
  "Japan",
  "Jordan",
  "Kazakhstan",
  "Kenya",
  "Kosovo",
  "Kyrgyzstan",
  "Latvia",
  "Lebanon",
  "Lithuania",
  "Luxembourg",
  "Malaysia",
  "Maldives",
  "Malta",
  "Mauritius",
  "Mexico",
  "Moldova",
  "Morocco",
  "Nepal",
  "Netherlands",
  "New Zealand",
  "Nigeria",
  "Norway",
  "Philippines",
  "Poland",
  "Portugal",
  "Romania",
  "Russia",
  "Singapore",
  "Slovakia",
  "Slovenia",
  "South Africa",
  "South Korea",
  "Spain",
  "Sri Lanka",
  "Sweden",
  "Switzerland",
  "Taiwan",
  "Tajikistan",
  "Tanzania",
  "Thailand",
  "Tunisia",
  "Turkey",
  "Turkmenistan",
  "Uganda",
  "Ukraine",
  "Uzbekistan",
  "Vietnam",
  "Zimbabwe",
  "Other",
];

const STUDY_PROGRAM_LEVELS = [
  "English as a Second Language (ESL)",
  "1 Year Post Secondary Certificate",
  "2 Year Undergraduate Diploma",
  "3 Year Undergraduate Advance Diploma",
  "3-years Bachelor's Degree",
  "4-years Bachelors Degree",
  "Post Graduate Certificate / Masters Degree",
];

const INTAKE_OPTIONS = [
  "Fall 2026 (September - December)",
  "Winter 2027 (January - April)",
  "Spring / Summer 2027 (May - August)",
  "Fall 2027 (September - December)",
  "Winter 2028 (January - April)",
];

const DISCIPLINES = [
  "Business, Management and Economics",
  "Law, Politics, Social, Community Service and Teaching",
  "English for Academic Studies",
  "Health Sciences, Medicine, Nursing, Paramedics and Kinesiology",
];

const SUB_CATEGORIES = [
  "Engineering and Technology",
  "Sciences & Computing",
  "Arts & Humanities",
  "Business Management and Economics",
  "Law, Politics, Social, Community Service and Teaching",
];

const REFERRAL_SOURCES = [
  "Seminar",
  "Internet Search (Google, Yahoo etc)",
  "Newspaper Advertisement",
  "Facebook",
  "Personal Reference",
  "Telephone",
  "Youtube",
  "Website of Immigration Consultants of Canada Regulatory Council (ICCRC / CICC)",
  "SCIS local office in my country of residence",
];

const IELTS_BANDS = [
  "9",
  "8.5",
  "8",
  "7.5",
  "7",
  "6.5",
  "6",
  "Less then 6",
];

interface StudentAssessmentFormProps {
  embedded?: boolean;
}

export default function StudentAssessmentForm({
  embedded = false,
}: StudentAssessmentFormProps = {}) {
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

  const [phoneCountryCode, setPhoneCountryCode] = useState("+92");
  const [phoneAreaCode, setPhoneAreaCode] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");

  const [cellCountryCode, setCellCountryCode] = useState("+92");
  const [cellAreaCode, setCellAreaCode] = useState("");
  const [cellNumber, setCellNumber] = useState("");

  const [email, setEmail] = useState("");
  const [dobMonth, setDobMonth] = useState("");
  const [dobDay, setDobDay] = useState("");
  const [dobYear, setDobYear] = useState("");
  const [age, setAge] = useState("");
  const [maritalStatus, setMaritalStatus] = useState("");

  // 2. Education
  const [educationalQualification, setEducationalQualification] = useState("");
  const [yearsOfStudy, setYearsOfStudy] = useState("");
  const [institutionName, setInstitutionName] = useState("");
  const [countryOfEducation, setCountryOfEducation] = useState("Pakistan");
  const [gradeCgpa, setGradeCgpa] = useState("");

  // 3. Professional Background
  const [profession, setProfession] = useState("");
  const [yearsOfExperience, setYearsOfExperience] = useState("");
  const [cvFile, setCvFile] = useState<File | null>(null);
  const [cvError, setCvError] = useState("");

  // 4. Language Skills
  const [appearedInIelts, setAppearedInIelts] = useState("");
  const [ieltsMonth, setIeltsMonth] = useState("");
  const [ieltsDay, setIeltsDay] = useState("");
  const [ieltsYear, setIeltsYear] = useState("");

  const [ieltsReading, setIeltsReading] = useState("");
  const [ieltsWriting, setIeltsWriting] = useState("");
  const [ieltsSpeaking, setIeltsSpeaking] = useState("");
  const [ieltsListening, setIeltsListening] = useState("");

  const [takenGre, setTakenGre] = useState("");
  const [greScore, setGreScore] = useState("");
  const [takenGmat, setTakenGmat] = useState("");
  const [gmatScore, setGmatScore] = useState("");

  // 5. Family Members
  const [spouseFirstName, setSpouseFirstName] = useState("");
  const [spouseLastName, setSpouseLastName] = useState("");
  const [kidsUnder21, setKidsUnder21] = useState("");
  const [kidsOver22, setKidsOver22] = useState("");

  // 6. Education Plan
  const [selectedPrograms, setSelectedPrograms] = useState<string[]>([]);
  const [selectedIntakes, setSelectedIntakes] = useState<string[]>([]);
  const [selectedDisciplines, setSelectedDisciplines] = useState<string[]>([]);
  const [selectedSubCategories, setSelectedSubCategories] = useState<string[]>([]);

  // 7. Financing for Studies
  const [tuitionAffordability, setTuitionAffordability] = useState<number>(18000);
  const [applicationFeeAffordability, setApplicationFeeAffordability] = useState<number>(150);
  const [financierName, setFinancierName] = useState("");
  const [financierRelationship, setFinancierRelationship] = useState("");
  const [financingEvidence, setFinancingEvidence] = useState("");

  // 8. Background Information
  const [visaRefusal, setVisaRefusal] = useState("");
  const [refusalDetails, setRefusalDetails] = useState("");

  // 9. Referral
  const [referralSources, setReferralSources] = useState<string[]>([]);

  // Honeypot
  const [honeypot, setHoneypot] = useState("");

  const formTopRef = useRef<HTMLDivElement>(null);

  const toggleArrayItem = (list: string[], setList: (val: string[]) => void, item: string) => {
    if (list.includes(item)) {
      setList(list.filter((x) => x !== item));
    } else {
      setList([...list, item]);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const allowedTypes = [
      "application/pdf",
      "application/msword",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      "text/plain",
    ];

    if (!allowedTypes.includes(file.type) && !file.name.match(/\.(pdf|doc|docx|txt)$/i)) {
      setCvError("Invalid format. Please upload a PDF, DOC, DOCX, or TXT file.");
      setCvFile(null);
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      setCvError("File size exceeds 10MB limit. Please upload a smaller file.");
      setCvFile(null);
      return;
    }

    setCvError("");
    setCvFile(file);
  };

  const validateForm = (): boolean => {
    const err: FormErrors = {};

    // Basic Information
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

    if (!phoneNumber.trim()) {
      err.phoneNumber = "Phone number is required";
    } else if (!isValidPhone(phoneNumber)) {
      err.phoneNumber = "Please enter a valid phone number (7 to 15 digits)";
    }

    if (!cellNumber.trim()) {
      err.cellPhone = "Cell / WhatsApp phone is required";
    } else if (!isValidPhone(cellNumber)) {
      err.cellPhone = "Please enter a valid mobile number (7 to 15 digits)";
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

    // Education
    if (!educationalQualification) {
      err.educationalQualification = "Educational qualification is required";
    }

    const studyErr = validateInteger(yearsOfStudy, { label: "Total years of study", min: 1, max: 30 });
    if (studyErr) {
      err.yearsOfStudy = studyErr;
    }

    if (!institutionName.trim()) {
      err.institutionName = "Name of institution is required";
    }
    if (!gradeCgpa.trim()) {
      err.gradeCgpa = "Grade or CGPA in last level of study is required";
    }

    // Professional
    if (!profession.trim()) {
      err.profession = "What is your profession is required";
    }
    if (!yearsOfExperience) {
      err.yearsOfExperience = "# of years of experience is required";
    }

    // Language
    if (!appearedInIelts) {
      err.appearedInIelts = "Please indicate if you appeared in IELTS";
    }
    if (!ieltsMonth || !ieltsDay || !ieltsYear) {
      err.ieltsDate = "Date of IELTS exam (or expected date) is required";
    }
    if (!takenGre) {
      err.takenGre = "Please select Yes or No for GRE";
    }
    if (!takenGmat) {
      err.takenGmat = "Please select Yes or No for GMAT";
    }

    // Financing
    if (!financierName.trim()) {
      err.financierName = "Name of financier is required";
    } else if (!isValidName(financierName)) {
      err.financierName = "Please enter a valid financier name (letters only)";
    }

    if (!financierRelationship.trim()) {
      err.financierRelationship = "Relationship with financier is required";
    }
    if (!financingEvidence.trim()) {
      err.financingEvidence = "Type of evidence available for financing is required";
    }

    // Background
    if (!visaRefusal) {
      err.visaRefusal = "Please indicate if you had any prior visa refusal";
    }

    // Referral
    if (referralSources.length === 0) {
      err.referralSources = "Please select at least one source";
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

    if (honeypot) {
      return;
    }

    if (!validateForm()) {
      return;
    }

    setLoading(true);
    const generatedId = "SCIS-STU-" + Math.floor(100000 + Math.random() * 900000);
    setSubmissionId(generatedId);

    const payload = {
      formType: "student",
      documentTitle: "Student Study Visa Assessment",
      submissionId: generatedId,
      applicantName: `${firstName} ${lastName}`.trim(),
      applicantEmail: email,
      applicantPhone: `${cellCountryCode} ${cellAreaCode ? cellAreaCode + "-" : ""}${cellNumber}`.trim(),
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
              label: "Phone",
              value: [phoneCountryCode, phoneAreaCode, phoneNumber].filter(Boolean).join(" "),
            },
            {
              label: "Cell Phone",
              value: `${cellCountryCode} ${cellAreaCode ? cellAreaCode + "-" : ""}${cellNumber}`.trim(),
            },
            { label: "Email Address", value: email },
            {
              label: "Date of Birth",
              value: [dobDay, dobMonth, dobYear].filter(Boolean).join("/"),
            },
            { label: "Age", value: age },
            { label: "Marital Status", value: maritalStatus },
          ],
        },
        {
          title: "2. Educational Background",
          fields: [
            { label: "Educational Qualification", value: educationalQualification },
            { label: "Years of Full-Time Study", value: yearsOfStudy },
            { label: "Name of Institution", value: institutionName },
            { label: "Country of Education", value: countryOfEducation },
            { label: "Grade / Percentage / CGPA", value: gradeCgpa },
          ],
        },
        {
          title: "3. Professional Background & CV",
          fields: [
            { label: "Profession", value: profession },
            { label: "Years of Experience", value: yearsOfExperience },
            { label: "CV Document Attached", value: cvFile ? cvFile.name : "None attached" },
          ],
        },
        {
          title: "4. Language Skills & Standardized Tests",
          fields: [
            { label: "Appeared in IELTS", value: appearedInIelts },
            {
              label: "IELTS Test Date",
              value: [ieltsDay, ieltsMonth, ieltsYear].filter(Boolean).join("/"),
            },
            { label: "IELTS Reading", value: ieltsReading },
            { label: "IELTS Writing", value: ieltsWriting },
            { label: "IELTS Speaking", value: ieltsSpeaking },
            { label: "IELTS Listening", value: ieltsListening },
            { label: "Appeared in GRE", value: takenGre },
            { label: "GRE Score", value: greScore },
            { label: "Appeared in GMAT", value: takenGmat },
            { label: "GMAT Score", value: gmatScore },
          ],
        },
        {
          title: "5. Family Members",
          fields: [
            {
              label: "Spouse Name",
              value: [spouseFirstName, spouseLastName].filter(Boolean).join(" "),
            },
            { label: "Kids 21 or Younger", value: kidsUnder21 },
            { label: "Kids 22 or Older", value: kidsOver22 },
          ],
        },
        {
          title: "6. Desired Education Plan",
          fields: [
            { label: "Desired Study Level", value: selectedPrograms.join(", ") },
            { label: "Preferred Intakes", value: selectedIntakes.join(", ") },
            { label: "Study Disciplines", value: selectedDisciplines.join(", ") },
            { label: "Specializations", value: selectedSubCategories.join(", ") },
          ],
        },
        {
          title: "7. Financing & Sponsorship",
          fields: [
            { label: "Annual Tuition Budget", value: `$${tuitionAffordability.toLocaleString()} USD` },
            { label: "Institution App Fee Willing to Pay", value: `$${applicationFeeAffordability} USD` },
            { label: "Financier Name", value: financierName },
            { label: "Relationship with Financier", value: financierRelationship },
            { label: "Type of Financial Evidence", value: financingEvidence },
          ],
        },
        {
          title: "8. Immigration & Visa Background",
          fields: [
            { label: "Previous Visa Refusals", value: visaRefusal },
            { label: "Refusal Details", value: refusalDetails },
          ],
        },
        {
          title: "9. Referral Information",
          fields: [
            { label: "Referral Sources", value: referralSources.join(", ") },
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
      console.error("Failed to submit student assessment:", err);
    } finally {
      setLoading(false);
      setSubmitted(true);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleReset = () => {
    setSubmitted(false);
    setSubmissionId("");
    setErrors({});
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className={embedded ? "w-full" : "min-h-screen bg-[#faf8f7] text-[var(--ink)]"}>
      {/* Top Breadcrumb & Hero */}
      {!embedded && (
        <section className="bg-gradient-to-b from-white via-[#fff5f5] to-[#fdecee] border-b border-[var(--line)] py-12 md:py-16">
          <div className="suncore-w">
            <div className="max-w-4xl mx-auto text-center" ref={formTopRef}>
              {/* Breadcrumb */}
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
                <span className="text-[var(--ink)] font-semibold">Study Permit Assessment</span>
              </nav>

              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 border border-red-200 shadow-xs text-xs md:text-sm font-bold text-[var(--red)] mb-4">
                <span>🎓</span>
                <span>DLI Admissions & Canadian Study Permit Experts • Toronto & Calgary</span>
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-[var(--ink)] tracking-tight leading-tight mb-4">
                Assessment Form for <span className="text-[var(--red)]">Study Permit</span>
              </h1>

              <p className="text-sm sm:text-base md:text-lg text-[var(--mut)] max-w-2xl mx-auto leading-relaxed">
                Complete this preliminary assessment for student visa admission, Designated Learning
                Institutions (DLI), Student Direct Stream (SDS), and post-graduation work permit (PGWP)
                pathways in Canada, USA, UK, and Australia.
              </p>

              {/* Trust Badges */}
              <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-5 mt-6 text-xs sm:text-sm font-bold text-slate-700">
                <span className="inline-flex items-center gap-1.5 bg-white/95 px-3 py-1.5 rounded-xl border border-slate-200 shadow-xs">
                  <span className="text-emerald-600 font-black">✓</span> 100% Free Initial Assessment
                </span>
                <span className="inline-flex items-center gap-1.5 bg-white/95 px-3 py-1.5 rounded-xl border border-slate-200 shadow-xs">
                  <span className="text-[var(--red)] font-black">⚡</span> 24-Hour Review Turnaround
                </span>
                <span className="inline-flex items-center gap-1.5 bg-white/95 px-3 py-1.5 rounded-xl border border-slate-200 shadow-xs">
                  <span className="text-indigo-600 font-black">🍁</span> CICC RCIC Legal Supervision
                </span>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Main Form Section */}
      <section className={embedded ? "w-full" : "py-10 md:py-16"}>
        <div className="suncore-w">
          <div className="max-w-4xl mx-auto">
            {submitted ? (
              /* Success Confirmation Card */
              <div className="bg-white rounded-3xl p-8 sm:p-12 border border-emerald-200 shadow-[0_20px_50px_rgba(16,185,129,0.12)] text-center animate-fade-in">
                <div className="w-20 h-20 rounded-full bg-emerald-500 text-white flex items-center justify-center text-4xl font-bold mx-auto mb-6 shadow-xl shadow-emerald-500/25">
                  ✓
                </div>

                <span className="inline-block text-xs font-black uppercase tracking-wider text-emerald-700 bg-emerald-50 border border-emerald-200 px-3.5 py-1 rounded-full mb-3">
                  Application Received Successfully
                </span>

                <h2 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[var(--ink)] mb-3">
                  Thank You, {firstName} {lastName}!
                </h2>

                <p className="text-sm sm:text-base text-[var(--mut)] max-w-xl mx-auto mb-6 leading-relaxed">
                  Your Student Permit assessment has been assigned to our Toronto student immigration
                  and admissions desk. We are reviewing your educational credentials, IELTS profile, and
                  DLI institution matching.
                </p>

                <div className="inline-flex flex-col sm:flex-row items-center gap-3 p-4 rounded-2xl bg-slate-50 border border-slate-200 mb-8 max-w-lg mx-auto">
                  <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                    Application Tracking ID:
                  </span>
                  <span className="text-base sm:text-lg font-mono font-black text-[var(--red)] bg-white px-3 py-1 rounded-lg border border-red-200 shadow-xs">
                    {submissionId}
                  </span>
                </div>

                {/* Profile Summary Snapshot */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 text-left max-w-2xl mx-auto mb-8 bg-slate-50/70 p-5 rounded-2xl border border-slate-200/80 text-xs text-slate-700">
                  <div>
                    <span className="text-slate-400 block font-semibold">Qualification</span>
                    <span className="font-bold">{educationalQualification || "N/A"}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block font-semibold">Institution</span>
                    <span className="font-bold">{institutionName || "N/A"}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block font-semibold">Last Grade/CGPA</span>
                    <span className="font-bold">{gradeCgpa || "N/A"}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block font-semibold">IELTS Status</span>
                    <span className="font-bold">{appearedInIelts === "Yes" ? "Appeared" : "Expected"}</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block font-semibold">Tuition Affordability</span>
                    <span className="font-bold text-emerald-700">${tuitionAffordability.toLocaleString()} USD/yr</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block font-semibold">Financing Sponsor</span>
                    <span className="font-bold">{financierRelationship || "Self"}</span>
                  </div>
                </div>

                {/* Direct Contact Action */}
                <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                  <a
                    href={`https://api.whatsapp.com/send?phone=15873062066&text=Hello%20Suncore,%20I%20have%20submitted%20my%20Student%20Assessment%20Form.%20My%20Tracking%20ID%20is%20${submissionId}.%20Please%20review.`}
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
                    className="w-full sm:w-auto px-6 py-3 rounded-xl text-sm font-bold border border-slate-300 hover:border-slate-500 text-slate-700 hover:text-black transition-colors"
                  >
                    Submit Another Assessment
                  </button>
                </div>
              </div>
            ) : (
              /* The Full JotForm Assessment Form */
              <form
                onSubmit={handleSubmit}
                noValidate
                className="bg-white rounded-3xl p-6 sm:p-10 md:p-12 border border-slate-200/90 shadow-[0_12px_45px_rgba(0,0,0,0.06)] relative overflow-hidden"
              >
                {/* Brand Top Stripe */}
                <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-[var(--red)] via-[var(--red2)] to-[var(--ink)]" />

                {/* Global Validation Error Banner */}
                {Object.keys(errors).length > 0 && (
                  <div className="mb-8 p-4 rounded-2xl bg-red-50 border-2 border-red-300 text-red-900 text-sm animate-shake">
                    <div className="flex items-start gap-3">
                      <span className="text-xl">⚠️</span>
                      <div>
                        <p className="font-bold">
                          Please complete all required fields — {Object.keys(errors).length} item(s) need attention.
                        </p>
                        <p className="text-xs text-red-700 mt-1">
                          Review the highlighted red fields below to ensure our consultants have accurate academic credentials.
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Honeypot Anti-Spam (Hidden) */}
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
                <div className="mb-12">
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
                        placeholder="e.g. Ali"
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
                        placeholder="e.g. Khan"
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

                    {/* Street Address 1 */}
                    <div className="md:col-span-2">
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                        Street Address <span className="text-[var(--red)]">*</span>
                      </label>
                      <input
                        type="text"
                        value={streetAddress1}
                        onChange={(e) => setStreetAddress1(e.target.value)}
                        placeholder="House / Apartment #, Street name"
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
                        className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-slate-50/50 text-sm transition-all focus:outline-none focus:border-[var(--red)] focus:ring-2 focus:ring-red-100"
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
                        placeholder="e.g. Lahore / Toronto"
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
                        placeholder="e.g. Punjab / Ontario"
                        className={`w-full px-4 py-3 rounded-xl border text-sm transition-all focus:outline-none focus:ring-2 ${
                          errors.stateProvince
                            ? "border-red-400 bg-red-50/40 focus:ring-red-400"
                            : "border-slate-300 bg-slate-50/50 focus:border-[var(--red)] focus:ring-red-100"
                        }`}
                      />
                      {errors.stateProvince && (
                        <p className="text-xs text-red-600 mt-1 font-semibold">{errors.stateProvince}</p>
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
                        placeholder="e.g. 54000 / M5H 2N2"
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
                        Email Address <span className="text-[var(--red)]">*</span>
                      </label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="student@example.com"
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

                    {/* Phone Number (Extended with Country, Area, Number - Responsive) */}
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                        Phone Number (Home / Office) <span className="text-[var(--red)]">*</span>
                      </label>
                      <div className="flex flex-wrap sm:flex-nowrap gap-2 w-full">
                        <input
                          type="text"
                          value={phoneCountryCode}
                          onChange={(e) => setPhoneCountryCode(e.target.value)}
                          placeholder="+92"
                          className="w-20 sm:w-24 shrink-0 px-3 py-3 rounded-xl border border-slate-300 bg-slate-50/50 text-sm text-center font-medium focus:outline-none focus:border-[var(--red)]"
                        />
                        <input
                          type="text"
                          value={phoneAreaCode}
                          onChange={(e) => setPhoneAreaCode(e.target.value)}
                          placeholder="Area"
                          className="w-20 sm:w-24 shrink-0 px-2 py-3 rounded-xl border border-slate-300 bg-slate-50/50 text-sm text-center focus:outline-none focus:border-[var(--red)]"
                        />
                        <input
                          type="tel"
                          value={phoneNumber}
                          onChange={(e) => setPhoneNumber(e.target.value)}
                          placeholder="Local phone number"
                          className="flex-1 min-w-[140px] px-3 py-3 rounded-xl border border-slate-300 bg-slate-50/50 text-sm focus:outline-none focus:border-[var(--red)]"
                        />
                      </div>
                      {errors.phoneNumber && (
                        <p className="text-xs text-red-600 mt-1 font-semibold">{errors.phoneNumber}</p>
                      )}
                    </div>

                    {/* Cell Phone (WhatsApp - Responsive) */}
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                        Cell Phone (WhatsApp) <span className="text-[var(--red)]">*</span>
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
                          value={cellAreaCode}
                          onChange={(e) => setCellAreaCode(e.target.value)}
                          placeholder="Prefix"
                          className="w-20 sm:w-24 shrink-0 px-2 py-3 rounded-xl border border-slate-300 bg-slate-50/50 text-sm text-center focus:outline-none focus:border-[var(--red)]"
                        />
                        <input
                          type="tel"
                          value={cellNumber}
                          onChange={(e) => setCellNumber(e.target.value)}
                          placeholder="300 1234567"
                          className="flex-1 min-w-[140px] px-3 py-3 rounded-xl border border-slate-300 bg-slate-50/50 text-sm focus:outline-none focus:border-[var(--red)]"
                        />
                      </div>
                      {errors.cellPhone && (
                        <p className="text-xs text-red-600 mt-1 font-semibold">{errors.cellPhone}</p>
                      )}
                    </div>

                    {/* Your Date of Birth */}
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
                          min="1950"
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

                    {/* Age & Marital Status */}
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                          Your Age <span className="text-xs font-normal text-slate-400">(Years)</span>
                        </label>
                        <input
                          type="number"
                          value={age}
                          onChange={(e) => setAge(e.target.value)}
                          placeholder="e.g. 21"
                          className="w-full px-4 py-3 rounded-xl border border-slate-300 bg-slate-50/50 text-sm focus:outline-none focus:border-[var(--red)]"
                        />
                      </div>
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
                          <p className="text-xs text-red-600 mt-1 font-semibold">
                            {errors.maritalStatus}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                </div>

                {/* SECTION 2: EDUCATION */}
                <div className="mb-12">
                  <div className="flex items-start gap-3.5 pb-3 mb-6 border-b border-slate-200">
                    <div className="w-8 h-8 rounded-xl bg-red-100 text-[var(--red)] font-extrabold text-sm flex items-center justify-center flex-shrink-0 -mt-0.5">
                      2
                    </div>
                    <h2 className="text-xl sm:text-2xl font-extrabold text-[var(--ink)] !m-0 leading-tight">
                      Educational Background
                    </h2>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {/* Educational Qualification */}
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                        Highest Qualification Completed <span className="text-[var(--red)]">*</span>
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
                          { value: "Diploma", label: "Diploma (2-3 years)" },
                          {
                            value: "High School",
                            label: "High School (Grade 12 / A-Levels / FSC)",
                          },
                          {
                            value: "Secondary School",
                            label: "Secondary School (Matric / O-Levels)",
                          },
                        ]}
                      />
                      {errors.educationalQualification && (
                        <p className="text-xs text-red-600 mt-1 font-semibold">
                          {errors.educationalQualification}
                        </p>
                      )}
                    </div>

                    {/* Total # of years of study */}
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                        Total # of Years of Study <span className="text-[var(--red)]">*</span>
                      </label>
                      <input
                        type="number"
                        value={yearsOfStudy}
                        onChange={(e) => setYearsOfStudy(e.target.value)}
                        placeholder="e.g. 16 (for 4-yr Bachelor's)"
                        className={`w-full px-4 py-3 rounded-xl border text-sm transition-all focus:outline-none focus:ring-2 ${
                          errors.yearsOfStudy
                            ? "border-red-400 bg-red-50/40 focus:ring-red-400"
                            : "border-slate-300 bg-slate-50/50 focus:border-[var(--red)] focus:ring-red-100"
                        }`}
                      />
                      {errors.yearsOfStudy && (
                        <p className="text-xs text-red-600 mt-1 font-semibold">
                          {errors.yearsOfStudy}
                        </p>
                      )}
                    </div>

                    {/* Name of Institution */}
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                        Name of Last Institution Attended <span className="text-[var(--red)]">*</span>
                      </label>
                      <input
                        type="text"
                        value={institutionName}
                        onChange={(e) => setInstitutionName(e.target.value)}
                        placeholder="e.g. Lahore University of Management Sciences (LUMS)"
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

                    {/* Country of Education */}
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                        Country of Education
                      </label>
                      <CustomSelect
                        value={countryOfEducation}
                        onChange={setCountryOfEducation}
                        searchable={true}
                        options={COUNTRIES_LIST}
                      />
                    </div>

                    {/* Grade or CGPA */}
                    <div className="md:col-span-2">
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                        Grade or CGPA in Last Level of Study <span className="text-[var(--red)]">*</span>
                      </label>
                      <input
                        type="text"
                        value={gradeCgpa}
                        onChange={(e) => setGradeCgpa(e.target.value)}
                        placeholder="e.g. 3.45 / 4.00 or 78% or Grade A"
                        className={`w-full px-4 py-3 rounded-xl border text-sm transition-all focus:outline-none focus:ring-2 ${
                          errors.gradeCgpa
                            ? "border-red-400 bg-red-50/40 focus:ring-red-400"
                            : "border-slate-300 bg-slate-50/50 focus:border-[var(--red)] focus:ring-red-100"
                        }`}
                      />
                      {errors.gradeCgpa && (
                        <p className="text-xs text-red-600 mt-1 font-semibold">
                          {errors.gradeCgpa}
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                {/* SECTION 3: PROFESSIONAL BACKGROUND */}
                <div className="mb-12">
                  <div className="flex items-start gap-3.5 pb-3 mb-6 border-b border-slate-200">
                    <div className="w-8 h-8 rounded-xl bg-red-100 text-[var(--red)] font-extrabold text-sm flex items-center justify-center flex-shrink-0 -mt-0.5">
                      3
                    </div>
                    <h2 className="text-xl sm:text-2xl font-extrabold text-[var(--ink)] !m-0 leading-tight">
                      Professional Background
                    </h2>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {/* Profession */}
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                        What is your profession (if applicable) <span className="text-[var(--red)]">*</span>
                      </label>
                      <input
                        type="text"
                        value={profession}
                        onChange={(e) => setProfession(e.target.value)}
                        placeholder="e.g. Software Engineer / Student / Business Analyst"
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

                    {/* Years of Experience */}
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                        # of Years of Experience (if applicable) <span className="text-[var(--red)]">*</span>
                      </label>
                      <CustomSelect
                        value={yearsOfExperience}
                        onChange={(val) => {
                          setYearsOfExperience(val);
                          if (errors.yearsOfExperience)
                            setErrors({ ...errors, yearsOfExperience: "" });
                        }}
                        placeholder="Please Select"
                        options={[
                          {
                            value: "Less than 1 year / Fresh Graduate",
                            label: "Less than 1 year / Fresh Graduate",
                          },
                          { value: "1 year", label: "1 year" },
                          { value: "2 years", label: "2 years" },
                          { value: "3 years", label: "3 years" },
                          { value: "4 years", label: "4 years" },
                          { value: "5 years", label: "5 years" },
                          { value: "6 years or more", label: "6 years or more" },
                        ]}
                      />
                      {errors.yearsOfExperience && (
                        <p className="text-xs text-red-600 mt-1 font-semibold">
                          {errors.yearsOfExperience}
                        </p>
                      )}
                    </div>

                    {/* CV Upload */}
                    <div className="md:col-span-2">
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                        Upload Your CV / Resume{" "}
                        <span className="text-xs font-normal text-slate-500">
                          (PDF, DOC, DOCX or TXT - max 10MB. Helps expedite academic assessment)
                        </span>
                      </label>
                      <div className="border-2 border-dashed border-slate-300 hover:border-[var(--red)] rounded-2xl p-6 text-center transition-colors bg-slate-50/50 cursor-pointer relative">
                        <input
                          type="file"
                          accept=".pdf,.doc,.docx,.txt"
                          onChange={handleFileUpload}
                          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                        />
                        <div className="flex flex-col items-center justify-center gap-2">
                          <span className="text-3xl">📄</span>
                          {cvFile ? (
                            <div className="flex items-center gap-2 bg-emerald-50 px-3 py-1.5 rounded-xl border border-emerald-200">
                              <span className="text-emerald-700 font-bold text-sm">
                                Attached: {cvFile.name} ({(cvFile.size / 1024 / 1024).toFixed(2)} MB)
                              </span>
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  setCvFile(null);
                                }}
                                className="text-red-500 hover:text-red-700 text-xs font-black ml-2"
                              >
                                ✕ Remove
                              </button>
                            </div>
                          ) : (
                            <>
                              <p className="text-sm font-bold text-[var(--ink)]">
                                Drag and drop files here, or <span className="text-[var(--red)] underline">Browse Files</span>
                              </p>
                              <p className="text-xs text-slate-500">
                                Supports .pdf, .doc, .docx, .txt (up to 10MB)
                              </p>
                            </>
                          )}
                        </div>
                      </div>
                      {cvError && (
                        <p className="text-xs text-red-600 mt-1.5 font-semibold">{cvError}</p>
                      )}
                    </div>
                  </div>
                </div>

                {/* SECTION 4: LANGUAGE SKILLS */}
                <div className="mb-12">
                  <div className="flex items-start gap-3.5 pb-3 mb-6 border-b border-slate-200">
                    <div className="w-8 h-8 rounded-xl bg-red-100 text-[var(--red)] font-extrabold text-sm flex items-center justify-center flex-shrink-0 -mt-0.5">
                      4
                    </div>
                    <h2 className="text-xl sm:text-2xl font-extrabold text-[var(--ink)] !m-0 leading-tight">
                      Language Skills & Standardized Tests
                    </h2>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-6">
                    {/* Have you appeared in IELTS */}
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                        Have you appeared in IELTS test? <span className="text-[var(--red)]">*</span>
                      </label>
                      <CustomSelect
                        value={appearedInIelts}
                        onChange={(val) => {
                          setAppearedInIelts(val);
                          if (errors.appearedInIelts)
                            setErrors({ ...errors, appearedInIelts: "" });
                        }}
                        placeholder="Please Select"
                        options={[
                          { value: "Yes", label: "Yes (Already Appeared)" },
                          { value: "No", label: "No (Planning to take test)" },
                        ]}
                      />
                      {errors.appearedInIelts && (
                        <p className="text-xs text-red-600 mt-1 font-semibold">
                          {errors.appearedInIelts}
                        </p>
                      )}
                    </div>

                    {/* Date of IELTS Exam */}
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                        Date of IELTS Exam <span className="font-normal text-slate-500">(or EXPECTED Date)*</span>
                      </label>
                      <div className="grid grid-cols-3 gap-2">
                        <input
                          type="number"
                          min="1"
                          max="12"
                          value={ieltsMonth}
                          onChange={(e) => setIeltsMonth(e.target.value)}
                          placeholder="MM"
                          className="px-3 py-3 rounded-xl border border-slate-300 bg-slate-50/50 text-sm text-center focus:outline-none focus:border-[var(--red)]"
                        />
                        <input
                          type="number"
                          min="1"
                          max="31"
                          value={ieltsDay}
                          onChange={(e) => setIeltsDay(e.target.value)}
                          placeholder="DD"
                          className="px-3 py-3 rounded-xl border border-slate-300 bg-slate-50/50 text-sm text-center focus:outline-none focus:border-[var(--red)]"
                        />
                        <input
                          type="number"
                          min="2020"
                          max="2030"
                          value={ieltsYear}
                          onChange={(e) => setIeltsYear(e.target.value)}
                          placeholder="YYYY"
                          className="px-3 py-3 rounded-xl border border-slate-300 bg-slate-50/50 text-sm text-center focus:outline-none focus:border-[var(--red)]"
                        />
                      </div>
                      {errors.ieltsDate && (
                        <p className="text-xs text-red-600 mt-1 font-semibold">{errors.ieltsDate}</p>
                      )}
                    </div>
                  </div>

                  {/* IELTS Band Matrix */}
                  <div className="mb-6">
                    <div className="flex items-center justify-between mb-2">
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                        Your IELTS Score / Expected IELTS Score by Module
                      </label>
                      <span className="text-[11px] font-semibold text-slate-500">
                        SDS Canada requires minimum 6.0 in all bands
                      </span>
                    </div>

                    <div className="overflow-x-auto border border-slate-200 rounded-2xl bg-white shadow-xs">
                      <table className="w-full text-xs text-left min-w-[560px]">
                        <thead>
                          <tr className="bg-slate-50 border-b border-slate-200 text-slate-700">
                            <th className="py-3 px-4 font-bold">Module</th>
                            {IELTS_BANDS.map((b) => (
                              <th key={b} className="py-3 px-2 text-center font-bold">
                                {b}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {/* Reading */}
                          <tr>
                            <td className="py-2.5 px-4 font-bold text-slate-800">Reading</td>
                            {IELTS_BANDS.map((b) => (
                              <td key={`r-${b}`} className="py-2.5 px-2 text-center">
                                <input
                                  type="radio"
                                  name="ieltsReading"
                                  checked={ieltsReading === b}
                                  onChange={() => setIeltsReading(b)}
                                  className="w-4 h-4 text-[var(--red)] focus:ring-red-400 accent-[var(--red)] cursor-pointer"
                                />
                              </td>
                            ))}
                          </tr>

                          {/* Writing */}
                          <tr>
                            <td className="py-2.5 px-4 font-bold text-slate-800">Writing</td>
                            {IELTS_BANDS.map((b) => (
                              <td key={`w-${b}`} className="py-2.5 px-2 text-center">
                                <input
                                  type="radio"
                                  name="ieltsWriting"
                                  checked={ieltsWriting === b}
                                  onChange={() => setIeltsWriting(b)}
                                  className="w-4 h-4 text-[var(--red)] focus:ring-red-400 accent-[var(--red)] cursor-pointer"
                                />
                              </td>
                            ))}
                          </tr>

                          {/* Speaking */}
                          <tr>
                            <td className="py-2.5 px-4 font-bold text-slate-800">Speaking</td>
                            {IELTS_BANDS.map((b) => (
                              <td key={`s-${b}`} className="py-2.5 px-2 text-center">
                                <input
                                  type="radio"
                                  name="ieltsSpeaking"
                                  checked={ieltsSpeaking === b}
                                  onChange={() => setIeltsSpeaking(b)}
                                  className="w-4 h-4 text-[var(--red)] focus:ring-red-400 accent-[var(--red)] cursor-pointer"
                                />
                              </td>
                            ))}
                          </tr>

                          {/* Listening */}
                          <tr>
                            <td className="py-2.5 px-4 font-bold text-slate-800">Listening</td>
                            {IELTS_BANDS.map((b) => (
                              <td key={`l-${b}`} className="py-2.5 px-2 text-center">
                                <input
                                  type="radio"
                                  name="ieltsListening"
                                  checked={ieltsListening === b}
                                  onChange={() => setIeltsListening(b)}
                                  className="w-4 h-4 text-[var(--red)] focus:ring-red-400 accent-[var(--red)] cursor-pointer"
                                />
                              </td>
                            ))}
                          </tr>
                        </tbody>
                      </table>
                    </div>
                  </div>

                  {/* GRE & GMAT Radios */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2">
                    {/* GRE */}
                    <div className="bg-slate-50/60 p-4 rounded-2xl border border-slate-200">
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                        Have you taken GRE Exam? <span className="text-[var(--red)]">*</span>
                      </label>
                      <div className="flex items-center gap-6">
                        <label className="flex items-center gap-2 cursor-pointer text-sm font-semibold text-slate-700">
                          <input
                            type="radio"
                            name="takenGre"
                            value="yes"
                            checked={takenGre === "yes"}
                            onChange={() => setTakenGre("yes")}
                            className="w-4 h-4 accent-[var(--red)] cursor-pointer"
                          />
                          <span>Yes</span>
                        </label>
                        <label className="flex items-center gap-2 cursor-pointer text-sm font-semibold text-slate-700">
                          <input
                            type="radio"
                            name="takenGre"
                            value="No"
                            checked={takenGre === "No"}
                            onChange={() => setTakenGre("No")}
                            className="w-4 h-4 accent-[var(--red)] cursor-pointer"
                          />
                          <span>No</span>
                        </label>
                      </div>
                      {takenGre === "yes" && (
                        <input
                          type="text"
                          value={greScore}
                          onChange={(e) => setGreScore(e.target.value)}
                          placeholder="Your GRE Score (e.g. 315)"
                          className="mt-3 w-full px-3 py-2 rounded-xl border border-slate-300 text-xs bg-white focus:outline-none focus:border-[var(--red)]"
                        />
                      )}
                      {errors.takenGre && (
                        <p className="text-xs text-red-600 mt-1 font-semibold">{errors.takenGre}</p>
                      )}
                    </div>

                    {/* GMAT */}
                    <div className="bg-slate-50/60 p-4 rounded-2xl border border-slate-200">
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                        Have you taken GMAT Exam? <span className="text-[var(--red)]">*</span>
                      </label>
                      <div className="flex items-center gap-6">
                        <label className="flex items-center gap-2 cursor-pointer text-sm font-semibold text-slate-700">
                          <input
                            type="radio"
                            name="takenGmat"
                            value="yes"
                            checked={takenGmat === "yes"}
                            onChange={() => setTakenGmat("yes")}
                            className="w-4 h-4 accent-[var(--red)] cursor-pointer"
                          />
                          <span>Yes</span>
                        </label>
                        <label className="flex items-center gap-2 cursor-pointer text-sm font-semibold text-slate-700">
                          <input
                            type="radio"
                            name="takenGmat"
                            value="No"
                            checked={takenGmat === "No"}
                            onChange={() => setTakenGmat("No")}
                            className="w-4 h-4 accent-[var(--red)] cursor-pointer"
                          />
                          <span>No</span>
                        </label>
                      </div>
                      {takenGmat === "yes" && (
                        <input
                          type="text"
                          value={gmatScore}
                          onChange={(e) => setGmatScore(e.target.value)}
                          placeholder="Your GMAT Score (e.g. 680)"
                          className="mt-3 w-full px-3 py-2 rounded-xl border border-slate-300 text-xs bg-white focus:outline-none focus:border-[var(--red)]"
                        />
                      )}
                      {errors.takenGmat && (
                        <p className="text-xs text-red-600 mt-1 font-semibold">{errors.takenGmat}</p>
                      )}
                    </div>
                  </div>
                </div>

                {/* SECTION 5: FAMILY MEMBERS */}
                <div className="mb-12">
                  <div className="flex items-start gap-3.5 pb-3 mb-6 border-b border-slate-200">
                    <div className="w-8 h-8 rounded-xl bg-red-100 text-[var(--red)] font-extrabold text-sm flex items-center justify-center flex-shrink-0 -mt-0.5">
                      5
                    </div>
                    <h2 className="text-xl sm:text-2xl font-extrabold text-[var(--ink)] !m-0 leading-tight">
                      Family Members
                    </h2>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {/* Spouse First Name */}
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                        Spouse First Name <span className="text-xs font-normal text-slate-400">(If Married)</span>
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

                    {/* Kids 21 or younger */}
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                        Number of Kids 21 Years or Younger
                      </label>
                      <CustomSelect
                        value={kidsUnder21}
                        onChange={setKidsUnder21}
                        placeholder="Please Select"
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

                    {/* Kids 22 or older */}
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                        Number of Kids 22 Years or Older
                      </label>
                      <CustomSelect
                        value={kidsOver22}
                        onChange={setKidsOver22}
                        placeholder="Please Select"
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

                {/* SECTION 6: EDUCATION PLAN */}
                <div className="mb-12">
                  <div className="flex items-start gap-3.5 pb-3 mb-6 border-b border-slate-200">
                    <div className="w-8 h-8 rounded-xl bg-red-100 text-[var(--red)] font-extrabold text-sm flex items-center justify-center flex-shrink-0 -mt-0.5">
                      6
                    </div>
                    <h2 className="text-xl sm:text-2xl font-extrabold text-[var(--ink)] !m-0 leading-tight">
                      Desired Education Plan
                    </h2>
                  </div>

                  {/* Level of Program */}
                  <div className="mb-6">
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                      Level of Program of Study You Wish to Pursue (Canada, USA, Australia, UK or Ireland)
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {STUDY_PROGRAM_LEVELS.map((prog) => {
                        const isChecked = selectedPrograms.includes(prog);
                        return (
                          <div
                            key={prog}
                            onClick={() => toggleArrayItem(selectedPrograms, setSelectedPrograms, prog)}
                            className={`p-3 rounded-xl border text-xs font-bold cursor-pointer transition-all flex items-center gap-2.5 select-none ${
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
                            <span>{prog}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Desired Intake */}
                  <div className="mb-6">
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                      Which Intake Are You Interested In?
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
                      {INTAKE_OPTIONS.map((intake) => {
                        const isChecked = selectedIntakes.includes(intake);
                        return (
                          <div
                            key={intake}
                            onClick={() => toggleArrayItem(selectedIntakes, setSelectedIntakes, intake)}
                            className={`p-3 rounded-xl border text-xs font-bold cursor-pointer transition-all flex items-center gap-2.5 select-none ${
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
                            <span>{intake}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Discipline */}
                  <div className="mb-6">
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                      Post Secondary Discipline You Are Interested In
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {DISCIPLINES.map((disc) => {
                        const isChecked = selectedDisciplines.includes(disc);
                        return (
                          <div
                            key={disc}
                            onClick={() => toggleArrayItem(selectedDisciplines, setSelectedDisciplines, disc)}
                            className={`p-3 rounded-xl border text-xs font-bold cursor-pointer transition-all flex items-center gap-2.5 select-none ${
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
                            <span>{disc}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Sub-Category */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                      Select Desired Sub-Category / Specialization
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {SUB_CATEGORIES.map((sub) => {
                        const isChecked = selectedSubCategories.includes(sub);
                        return (
                          <div
                            key={sub}
                            onClick={() => toggleArrayItem(selectedSubCategories, setSelectedSubCategories, sub)}
                            className={`p-3 rounded-xl border text-xs font-bold cursor-pointer transition-all flex items-center gap-2.5 select-none ${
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
                            <span>{sub}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* SECTION 7: FINANCING FOR STUDIES */}
                <div className="mb-12">
                  <div className="flex items-start gap-3.5 pb-3 mb-6 border-b border-slate-200">
                    <div className="w-8 h-8 rounded-xl bg-red-100 text-[var(--red)] font-extrabold text-sm flex items-center justify-center flex-shrink-0 -mt-0.5">
                      7
                    </div>
                    <h2 className="text-xl sm:text-2xl font-extrabold text-[var(--ink)] !m-0 leading-tight">
                      Financing & Sponsorship
                    </h2>
                  </div>

                  {/* Tuition Fee Range Slider */}
                  <div className="bg-slate-50/70 p-5 rounded-2xl border border-slate-200/90 mb-6">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                        Annual Tuition Fee You Are Able to Afford (in US Dollars)*
                      </label>
                      <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-white border border-red-200 shadow-xs">
                        <span className="text-xs font-bold text-slate-500">Selected Budget:</span>
                        <span className="text-base font-black text-[var(--red)]">
                          ${tuitionAffordability.toLocaleString()} USD
                        </span>
                      </div>
                    </div>

                    <input
                      type="range"
                      min={0}
                      max={50000}
                      step={1000}
                      value={tuitionAffordability}
                      onChange={(e) => setTuitionAffordability(Number(e.target.value))}
                      className="w-full h-2.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[var(--red)] mb-3"
                    />

                    <div className="flex justify-between text-[11px] font-bold text-slate-400">
                      <span>$0 USD</span>
                      <span>$10,000 USD</span>
                      <span>$25,000 USD</span>
                      <span>$40,000 USD</span>
                      <span>$50,000+ USD</span>
                    </div>
                  </div>

                  {/* Application Fee Slider */}
                  <div className="bg-slate-50/70 p-5 rounded-2xl border border-slate-200/90 mb-6">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider">
                        Institution Application Fee Willing to Pay (in US Dollars)
                      </label>
                      <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-white border border-slate-200 shadow-xs">
                        <span className="text-xs font-bold text-slate-500">Application Fee:</span>
                        <span className="text-base font-black text-[var(--ink)]">
                          ${applicationFeeAffordability} USD
                        </span>
                      </div>
                    </div>

                    <input
                      type="range"
                      min={0}
                      max={500}
                      step={25}
                      value={applicationFeeAffordability}
                      onChange={(e) => setApplicationFeeAffordability(Number(e.target.value))}
                      className="w-full h-2.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[var(--ink)] mb-3"
                    />

                    <div className="flex justify-between text-[11px] font-bold text-slate-400">
                      <span>$0 (Free App Waivers)</span>
                      <span>$150 USD</span>
                      <span>$300 USD</span>
                      <span>$500 USD</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    {/* Financier Name */}
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                        Name of the Person Financing Your Studies <span className="text-[var(--red)]">*</span>
                      </label>
                      <input
                        type="text"
                        value={financierName}
                        onChange={(e) => setFinancierName(e.target.value)}
                        placeholder="e.g. Self / Tariq Mahmood"
                        className={`w-full px-4 py-3 rounded-xl border text-sm transition-all focus:outline-none focus:ring-2 ${
                          errors.financierName
                            ? "border-red-400 bg-red-50/40 focus:ring-red-400"
                            : "border-slate-300 bg-slate-50/50 focus:border-[var(--red)] focus:ring-red-100"
                        }`}
                      />
                      {errors.financierName && (
                        <p className="text-xs text-red-600 mt-1 font-semibold">{errors.financierName}</p>
                      )}
                    </div>

                    {/* Relationship */}
                    <div>
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                        Relationship with Financier <span className="text-[var(--red)]">*</span>
                      </label>
                      <input
                        type="text"
                        value={financierRelationship}
                        onChange={(e) => setFinancierRelationship(e.target.value)}
                        placeholder="e.g. Self, Father, Mother, Brother, Spouse"
                        className={`w-full px-4 py-3 rounded-xl border text-sm transition-all focus:outline-none focus:ring-2 ${
                          errors.financierRelationship
                            ? "border-red-400 bg-red-50/40 focus:ring-red-400"
                            : "border-slate-300 bg-slate-50/50 focus:border-[var(--red)] focus:ring-red-100"
                        }`}
                      />
                      {errors.financierRelationship && (
                        <p className="text-xs text-red-600 mt-1 font-semibold">
                          {errors.financierRelationship}
                        </p>
                      )}
                    </div>

                    {/* Evidence Available */}
                    <div className="md:col-span-2">
                      <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                        Type of Evidence Available for Financing <span className="text-[var(--red)]">*</span>
                      </label>
                      <input
                        type="text"
                        value={financingEvidence}
                        onChange={(e) => setFinancingEvidence(e.target.value)}
                        placeholder="e.g. Personal Bank Statement, Father's Business Account, Property, Fixed Deposit"
                        className={`w-full px-4 py-3 rounded-xl border text-sm transition-all focus:outline-none focus:ring-2 ${
                          errors.financingEvidence
                            ? "border-red-400 bg-red-50/40 focus:ring-red-400"
                            : "border-slate-300 bg-slate-50/50 focus:border-[var(--red)] focus:ring-red-100"
                        }`}
                      />
                      {errors.financingEvidence && (
                        <p className="text-xs text-red-600 mt-1 font-semibold">
                          {errors.financingEvidence}
                        </p>
                      )}
                    </div>
                  </div>
                </div>

                {/* SECTION 8: BACKGROUND INFORMATION */}
                <div className="mb-12">
                  <div className="flex items-start gap-3.5 pb-3 mb-6 border-b border-slate-200">
                    <div className="w-8 h-8 rounded-xl bg-red-100 text-[var(--red)] font-extrabold text-sm flex items-center justify-center flex-shrink-0 -mt-0.5">
                      8
                    </div>
                    <h2 className="text-xl sm:text-2xl font-extrabold text-[var(--ink)] !m-0 leading-tight">
                      Immigration & Visa Background
                    </h2>
                  </div>

                  <div className="bg-slate-50/60 p-5 rounded-2xl border border-slate-200">
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-3">
                      Have you been refused a visa from Canada, the USA, the United Kingdom, New Zealand
                      or Australia? <span className="text-[var(--red)]">*</span>
                    </label>
                    <div className="flex items-center gap-8 mb-3">
                      <label className="flex items-center gap-2 cursor-pointer text-sm font-bold text-slate-700">
                        <input
                          type="radio"
                          name="visaRefusal"
                          value="Yes"
                          checked={visaRefusal === "Yes"}
                          onChange={() => setVisaRefusal("Yes")}
                          className="w-4 h-4 accent-[var(--red)] cursor-pointer"
                        />
                        <span>Yes</span>
                      </label>
                      <label className="flex items-center gap-2 cursor-pointer text-sm font-bold text-slate-700">
                        <input
                          type="radio"
                          name="visaRefusal"
                          value="No"
                          checked={visaRefusal === "No"}
                          onChange={() => setVisaRefusal("No")}
                          className="w-4 h-4 accent-[var(--red)] cursor-pointer"
                        />
                        <span>No</span>
                      </label>
                    </div>

                    {visaRefusal === "Yes" && (
                      <div className="mt-4 pt-3 border-t border-slate-200 animate-fade-in">
                        <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                          Please Provide Refusal Details (Country, Year, Reason cited in letter)
                        </label>
                        <textarea
                          rows={3}
                          value={refusalDetails}
                          onChange={(e) => setRefusalDetails(e.target.value)}
                          placeholder="e.g. Canada Study Permit refused in 2023 under section 216(1) ties to home country..."
                          className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-xs bg-white focus:outline-none focus:border-[var(--red)]"
                        />
                      </div>
                    )}

                    {errors.visaRefusal && (
                      <p className="text-xs text-red-600 mt-1 font-semibold">{errors.visaRefusal}</p>
                    )}
                  </div>
                </div>

                {/* SECTION 9: REFERRAL */}
                <div className="mb-12">
                  <div className="flex items-start gap-3.5 pb-3 mb-6 border-b border-slate-200">
                    <div className="w-8 h-8 rounded-xl bg-red-100 text-[var(--red)] font-extrabold text-sm flex items-center justify-center flex-shrink-0 -mt-0.5">
                      9
                    </div>
                    <h2 className="text-xl sm:text-2xl font-extrabold text-[var(--ink)] !m-0 leading-tight">
                      How Did You Hear About Us? <span className="text-[var(--red)]">*</span>
                    </h2>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                    {REFERRAL_SOURCES.map((src) => {
                      const isChecked = referralSources.includes(src);
                      return (
                        <div
                          key={src}
                          onClick={() => toggleArrayItem(referralSources, setReferralSources, src)}
                          className={`p-3 rounded-xl border text-xs font-bold cursor-pointer transition-all flex items-center gap-2.5 select-none ${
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
                          <span>{src}</span>
                        </div>
                      );
                    })}
                  </div>
                  {errors.referralSources && (
                    <p className="text-xs text-red-600 mt-2 font-semibold">
                      {errors.referralSources}
                    </p>
                  )}
                </div>

                {/* SUBMIT BUTTON */}
                <div className="pt-6 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="text-xs text-slate-500 font-medium text-center sm:text-left">
                    🔒 All student data is kept strictly confidential under CICC regulatory compliance.
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full sm:w-auto suncore-btn px-8 py-4 rounded-xl text-sm font-bold shadow-lg shadow-red-500/25 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    {loading ? (
                      <>
                        <span className="animate-spin inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full" />
                        <span>Evaluating Academic Profile...</span>
                      </>
                    ) : (
                      <>
                        <span>Submit Student Assessment</span>
                        <span>&rarr;</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
