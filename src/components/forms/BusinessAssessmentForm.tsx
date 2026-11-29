"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import CustomSelect from "@/components/ui/CustomSelect";
import { isValidEmail, isValidName, isValidPhone, validateCurrencyAmount, validateInteger } from "@/lib/validation";

interface FormErrors {
  [key: string]: string;
}

interface BusinessAssessmentFormProps {
  embedded?: boolean;
}

export default function BusinessAssessmentForm({
  embedded = false,
}: BusinessAssessmentFormProps = {}) {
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
  const [phoneNumber, setPhoneNumber] = useState("");
  const [cellPhoneCode, setCellPhoneCode] = useState("+92");
  const [cellPhone, setCellPhone] = useState("");
  const [email, setEmail] = useState("");
  const [age, setAge] = useState("");
  const [choiceOfProgram, setChoiceOfProgram] = useState("");
  const [maritalStatus, setMaritalStatus] = useState("");

  // 2. Business / Management Experience
  const [businessName, setBusinessName] = useState("");
  const [bizStreet1, setBizStreet1] = useState("");
  const [bizStreet2, setBizStreet2] = useState("");
  const [bizCity, setBizCity] = useState("");
  const [bizState, setBizState] = useState("");
  const [bizPostal, setBizPostal] = useState("");
  const [bizCountry, setBizCountry] = useState("Pakistan");

  const [typeOfBusiness, setTypeOfBusiness] = useState("");
  const [yearEstablished, setYearEstablished] = useState("");
  const [positionInCompany, setPositionInCompany] = useState("");
  const [ownershipPercentage, setOwnershipPercentage] = useState("");
  const [employeesSupervised, setEmployeesSupervised] = useState("");

  // 3. Net Worth in US Dollars (Assets)
  const [cashUsd, setCashUsd] = useState("");
  const [propertiesUsd, setPropertiesUsd] = useState("");
  const [stocksUsd, setStocksUsd] = useState("");
  const [businessValueUsd, setBusinessValueUsd] = useState("");
  const [otherAssetsUsd, setOtherAssetsUsd] = useState("");
  const [totalAssetsUsd, setTotalAssetsUsd] = useState("");

  // Net Worth (Liabilities)
  const [mortgagesUsd, setMortgagesUsd] = useState("");
  const [personalLoansUsd, setPersonalLoansUsd] = useState("");
  const [totalLiabilitiesUsd, setTotalLiabilitiesUsd] = useState("");

  // 4. Contribution Details & Preferences
  const [contributionAmountUsd, setContributionAmountUsd] = useState("");
  const [contributionTypes, setContributionTypes] = useState<string[]>([]);
  const [financingNeeded, setFinancingNeeded] = useState("");
  const [speedImportance, setSpeedImportance] = useState("");
  const [relocationOption, setRelocationOption] = useState("");
  const [mobilityCountries, setMobilityCountries] = useState<string[]>([]);
  const [simplicityImportance, setSimplicityImportance] = useState("");
  const [qualityOfLifeImportance, setQualityOfLifeImportance] = useState("");

  // 5. Family & Canadian Connections
  const [kidsUnder21, setKidsUnder21] = useState("0");
  const [kidsOver22, setKidsOver22] = useState("0");
  const [hasRelativesInCanada, setHasRelativesInCanada] = useState("");

  // 6. Referral
  const [howDidYouHear, setHowDidYouHear] = useState<string[]>([]);

  // Real-time calculation of Total Assets
  const calcTotalAssets = (
    c: string,
    p: string,
    s: string,
    b: string,
    o: string
  ) => {
    const parse = (v: string) => parseFloat(v.replace(/[^0-9.]/g, "")) || 0;
    const total = parse(c) + parse(p) + parse(s) + parse(b) + parse(o);
    setTotalAssetsUsd(total > 0 ? total.toLocaleString("en-US") : "");
  };

  // Real-time calculation of Total Liabilities
  const calcTotalLiabilities = (m: string, l: string) => {
    const parse = (v: string) => parseFloat(v.replace(/[^0-9.]/g, "")) || 0;
    const total = parse(m) + parse(l);
    setTotalLiabilitiesUsd(total > 0 ? total.toLocaleString("en-US") : "");
  };

  const toggleContributionType = (t: string) => {
    if (contributionTypes.includes(t)) {
      setContributionTypes(contributionTypes.filter((x) => x !== t));
    } else {
      setContributionTypes([...contributionTypes, t]);
    }
  };

  const toggleMobility = (c: string) => {
    if (mobilityCountries.includes(c)) {
      setMobilityCountries(mobilityCountries.filter((x) => x !== c));
    } else {
      setMobilityCountries([...mobilityCountries, c]);
    }
  };

  const toggleReferral = (src: string) => {
    if (howDidYouHear.includes(src)) {
      setHowDidYouHear(howDidYouHear.filter((x) => x !== src));
    } else {
      setHowDidYouHear([...howDidYouHear, src]);
    }
  };

  // Standard Validation
  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    // 1. Basic Info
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
      newErrors.cellPhone = "Please enter a valid cell phone number (7 to 15 digits)";
    }

    if (!email.trim()) {
      newErrors.email = "Email address is required";
    } else if (!isValidEmail(email)) {
      newErrors.email = "Please enter a valid email address (e.g. name@domain.com)";
    }

    if (age.trim()) {
      const ageErr = validateInteger(age, { label: "Age", min: 18, max: 95 });
      if (ageErr) newErrors.age = ageErr;
    }

    if (!choiceOfProgram) {
      newErrors.choiceOfProgram = "Please select your choice of residence or direct citizenship program";
    }
    if (!maritalStatus) newErrors.maritalStatus = "Please select your marital status";

    // 2. Business Experience
    if (!businessName.trim()) newErrors.businessName = "Name of business / employer is required";
    if (!typeOfBusiness.trim()) newErrors.typeOfBusiness = "Type of business / company is required";
    if (!positionInCompany) newErrors.positionInCompany = "Please select position in company";

    const ownErr = validateInteger(ownershipPercentage, { label: "Ownership %", min: 0, max: 100 });
    if (ownErr) newErrors.ownershipPercentage = ownErr;

    const empErr = validateInteger(employeesSupervised, { label: "Employees supervised", min: 0, max: 100000 });
    if (empErr) newErrors.employeesSupervised = empErr;

    if (yearEstablished.trim()) {
      const yearErr = validateInteger(yearEstablished, {
        label: "Year established",
        min: 1850,
        max: new Date().getFullYear(),
        required: false,
      });
      if (yearErr) newErrors.yearEstablished = yearErr;
    }

    // 3. Net Worth Assets
    const cashErr = validateCurrencyAmount(cashUsd, { label: "Cash / liquid assets", min: 0, currency: "USD" });
    if (cashErr) newErrors.cashUsd = cashErr;

    const propErr = validateCurrencyAmount(propertiesUsd, { label: "Properties value", min: 0, currency: "USD" });
    if (propErr) newErrors.propertiesUsd = propErr;

    const stockErr = validateCurrencyAmount(stocksUsd, { label: "Stocks value", min: 0, currency: "USD" });
    if (stockErr) newErrors.stocksUsd = stockErr;

    const bizErr = validateCurrencyAmount(businessValueUsd, { label: "Business value", min: 0, currency: "USD" });
    if (bizErr) newErrors.businessValueUsd = bizErr;

    const otherErr = validateCurrencyAmount(otherAssetsUsd, { label: "Other assets", min: 0, currency: "USD" });
    if (otherErr) newErrors.otherAssetsUsd = otherErr;

    // Liabilities
    const mortErr = validateCurrencyAmount(mortgagesUsd, { label: "Mortgages", min: 0, currency: "USD" });
    if (mortErr) newErrors.mortgagesUsd = mortErr;

    const loanErr = validateCurrencyAmount(personalLoansUsd, { label: "Personal loans", min: 0, currency: "USD" });
    if (loanErr) newErrors.personalLoansUsd = loanErr;

    // Referral
    if (howDidYouHear.length === 0) {
      newErrors.howDidYouHear = "Please select at least one source for how you heard about us";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      const firstKey = Object.keys(newErrors)[0];
      const el = document.getElementById(`field-${firstKey}`);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
      return false;
    }

    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setLoading(true);
    const id = "SCIS-BIZ-" + Math.floor(100000 + Math.random() * 900000);
    setSubmissionId(id);

    const payload = {
      formType: "business",
      documentTitle: "Business & Investor Assessment",
      submissionId: id,
      applicantName: `${firstName} ${lastName}`.trim(),
      applicantEmail: email,
      applicantPhone: `${cellPhoneCode} ${cellPhone}`.trim(),
      sections: [
        {
          title: "1. Basic Information",
          fields: [
            { label: "Full Name", value: `${firstName} ${lastName}`.trim() },
            {
              label: "Address",
              value: [streetAddress1, streetAddress2, city, stateProvince, postalCode]
                .filter(Boolean)
                .join(", "),
            },
            { label: "Phone", value: `${cellPhoneCode} ${cellPhone}`.trim() },
            { label: "Email", value: email },
            { label: "Age", value: age },
            { label: "Marital Status", value: maritalStatus },
            { label: "Choice of Program", value: choiceOfProgram },
          ],
        },
        {
          title: "2. Business / Senior Management Experience",
          fields: [
            { label: "Business / Employer Name", value: businessName },
            {
              label: "Business Address",
              value: [bizStreet1, bizStreet2, bizCity, bizState, bizPostal, bizCountry]
                .filter(Boolean)
                .join(", "),
            },
            { label: "Type of Business", value: typeOfBusiness },
            { label: "Year Established", value: yearEstablished },
            { label: "Position in Company", value: positionInCompany },
            { label: "Ownership Percentage", value: ownershipPercentage ? `${ownershipPercentage}%` : "" },
            { label: "Employees Supervised", value: employeesSupervised },
          ],
        },
        {
          title: "3. Net Worth in US Dollars",
          fields: [
            { label: "Cash & Liquid Assets", value: cashUsd ? `$${cashUsd} USD` : "" },
            { label: "Properties / Real Estate", value: propertiesUsd ? `$${propertiesUsd} USD` : "" },
            { label: "Publicly Traded Stocks", value: stocksUsd ? `$${stocksUsd} USD` : "" },
            { label: "Business Value", value: businessValueUsd ? `$${businessValueUsd} USD` : "" },
            { label: "Other Assets", value: otherAssetsUsd ? `$${otherAssetsUsd} USD` : "" },
            { label: "Total Assets", value: totalAssetsUsd ? `$${totalAssetsUsd} USD` : "" },
            { label: "Mortgages", value: mortgagesUsd ? `$${mortgagesUsd} USD` : "" },
            { label: "Personal Loans / Liabilities", value: personalLoansUsd ? `$${personalLoansUsd} USD` : "" },
            { label: "Total Liabilities", value: totalLiabilitiesUsd ? `$${totalLiabilitiesUsd} USD` : "" },
          ],
        },
        {
          title: "4. Contribution Details & Preferences",
          fields: [
            { label: "Contribution Amount", value: contributionAmountUsd ? `$${contributionAmountUsd} USD` : "" },
            { label: "Contribution Types", value: contributionTypes.join(", ") },
            { label: "Financing Needed", value: financingNeeded },
            { label: "Importance of Speed", value: speedImportance },
            { label: "Relocation Option", value: relocationOption },
            { label: "Desired Global Mobility Countries", value: mobilityCountries.join(", ") },
            { label: "Importance of Simplicity", value: simplicityImportance },
            { label: "Importance of Quality of Life", value: qualityOfLifeImportance },
          ],
        },
        {
          title: "5. Family Members & Canadian Connections",
          fields: [
            { label: "Kids 21 or Younger", value: kidsUnder21 },
            { label: "Kids 22 or Older", value: kidsOver22 },
            { label: "Relatives in Canada", value: hasRelativesInCanada },
          ],
        },
        {
          title: "6. Referral Information",
          fields: [
            { label: "Referral Sources", value: howDidYouHear.join(", ") },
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
      console.error("Failed to send assessment to API:", err);
    } finally {
      setLoading(false);
      setSubmitted(true);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const residencePrograms = [
    {
      id: "can-ent",
      title: "Canada Residency - Entrepreneur",
      detail: "(with net worth starting at C$600,000 and investment starting at C$200,000)",
      val: "Canada Residency - Entrepreneur (with net worth starting at C$600,000 and investment starting at C$200,000)",
    },
    {
      id: "can-inv",
      title: "Canada Residency - Investor",
      detail: "(with net worth of C$2.0 Million and investment of C$300,000 - Non Refundable or C$1.0 Million - Refundable after 5 years without any interest)",
      val: "Canada Residency - Investor (with net worth of C$2.0 Million and investment of C$300,000 - Non Refundable or C$1.0 Million - Refundable after 5 years without any interest)",
    },
    {
      id: "usa-eb5",
      title: "USA Residency (EB-5)",
      detail: "(with investment of US$500,000 / $800,000 TEA)",
      val: "USA Residency (with investment of US$500,000)",
    },
    {
      id: "uk-ent",
      title: "UK Residency - Entrepreneur / Innovator Founder",
      detail: "(With investment of GBP 200,000)",
      val: "UK Residency - Entrepreneur (With investment of GBP 200,000)",
    },
    {
      id: "uk-inv",
      title: "UK Residency - Investor",
      detail: "(With Investment of GBP 2 Million)",
      val: "UK Residency - Investor (With Investment of GBP 2 Million)",
    },
    {
      id: "portugal",
      title: "Portugal Golden Visa Residency",
      detail: "(With Investment of EUR 250,000 to 500,000)",
      val: "Portugal Residency (With Investment of EUR 250,000 to 500,000)",
    },
    {
      id: "greece",
      title: "Greece Golden Visa Residence",
      detail: "(With investment starting at EUR 250,000)",
      val: "Greece Residence (With investment starting at EUR250,000)",
    },
    {
      id: "malta-res",
      title: "Malta Permanent Residence Program (MPRP)",
      detail: "(With investment of EUR 600,000)",
      val: "Malta Residence Program (With investment of EUR 600,000)",
    },
    {
      id: "malta-cit",
      title: "Malta Direct Citizenship by Naturalization",
      detail: "(With investment of EUR 900,000)",
      val: "Malta Direct Citizenship (With investment of EUR 900,000)",
    },
    {
      id: "cyprus-res",
      title: "Cyprus Permanent Residency",
      detail: "(with investment of EUR 300,000)",
      val: "Cyprus Residency (with investment of EUR300,000)",
    },
    {
      id: "cyprus-cit",
      title: "Cyprus Direct Citizenship",
      detail: "(With Investment of EUR 2 Million)",
      val: "Cyprus Direct Citizenship (With Investment of EUR 2 Million)",
    },
    {
      id: "bulgaria-res",
      title: "Bulgaria Residency",
      detail: "(with investment of EUR 511,292)",
      val: "Bulgaria Residency (with investment of EUR511,292)",
    },
    {
      id: "bulgaria-cit",
      title: "Bulgaria Direct Citizenship",
      detail: "(with investment of EUR 1,024,000)",
      val: "Bulgaria Direct Citizenship (with investment of EUR1,024,000)",
    },
    {
      id: "antigua",
      title: "Antigua and Barbuda Direct Citizenship",
      detail: "(With investment starting at US$100,000 - Limited time)",
      val: "Antigua and Barbuda Direct Citizenship (With investment starting at US$100,000 - Limited time)",
    },
    {
      id: "stkitts",
      title: "St. Kitts and Nevis Direct Citizenship",
      detail: "(With Investment Starting at US$150,000 - Limited time)",
      val: "St. Kitts and Nevis (With Investment Starting at US$150,000 - Limited time)",
    },
    {
      id: "grenada",
      title: "Grenada Direct Citizenship (E-2 Treaty Eligible)",
      detail: "(With investment starting at US$150,000)",
      val: "Grenada Direct Citizenship (With investment starting at US$150,000)",
    },
    {
      id: "stlucia",
      title: "St. Lucia Direct Citizenship",
      detail: "(With investment starting at US$100,000)",
      val: "St. Lucia Direct Citizenship (With investment starting at US$100,000)",
    },
    {
      id: "dominica",
      title: "Dominica Direct Citizenship",
      detail: "(With investment starting at US$100,000)",
      val: "Dominica Direct Citizenship (With investment starting at US$100,000)",
    },
    {
      id: "fareast",
      title: "Far East Residence",
      detail: "(Hong Kong, Thailand, Malaysia, Singapore)",
      val: "Far East Residence (Hong Kong, Thailand, Malaysia, Singapore)",
    },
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
              <span className="text-[var(--ink)] font-semibold">
                Business Immigration & Citizenship
              </span>
            </nav>
          )}

          {/* Form Header Banner */}
          {!embedded && (
            <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/90 shadow-sm mb-8 text-center relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-[var(--red)] via-[var(--red2)] to-[var(--ink)]" />

              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-50 border border-red-200/80 text-xs font-bold text-[var(--red)] mb-4">
                <span>💼</span>
                <span>Entrepreneurs • Investors • Senior Executives</span>
              </div>

              <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[var(--ink)] tracking-tight mb-3">
                Assessment Form For Citizenship &amp; Residence by Investment
              </h1>

              <p className="text-sm sm:text-base text-[var(--mut)] max-w-2xl mx-auto leading-relaxed">
                Complete your profile evaluation. Our specialized business immigration advisors and authorized
                CICC legal team in Toronto and Calgary will assess your eligibility under Canadian Start-Up Visa,
                provincial entrepreneur programs, and global citizenship by investment routes.
              </p>

              {/* Quick Metrics */}
              <div className="flex flex-wrap items-center justify-center gap-4 mt-6 pt-6 border-t border-slate-100 text-xs font-semibold text-slate-600">
                <span className="flex items-center gap-1.5">
                  <span className="text-emerald-600 font-bold">✓</span> 100% Confidential Net Worth Review
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="text-emerald-600 font-bold">✓</span> No Initial Assessment Fee
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="text-emerald-600 font-bold">✓</span> Licensed CICC RCIC Legal Team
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
                Application Received Successfully
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-emerald-950 mt-3 mb-2">
                Thank You, {firstName} {lastName}!
              </h2>
              <p className="text-sm text-slate-600 mb-4 font-mono font-bold">
                Application Tracking ID: <span className="text-[var(--red)]">{submissionId}</span>
              </p>
              <p className="text-sm sm:text-base text-slate-700 max-w-xl mx-auto leading-relaxed mb-8">
                Your Assessment Form for Citizenship & Residence by Investment has been securely delivered to our
                senior corporate immigration partner. We will review your net worth structure and business track record
                and contact you at <b>{email}</b> and WhatsApp at <b>{cellPhoneCode} {cellPhone}</b> within 1 business day.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-4">
                <a
                  href={`https://api.whatsapp.com/send?phone=15873062066&text=Hello%20Suncore%20Team,%20I%20just%20submitted%20Business%20Assessment%20ID%20${submissionId}%20for%20${encodeURIComponent(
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
                  className="px-6 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-sm transition-all cursor-pointer"
                >
                  Submit Another Assessment
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-8">
              {/* Global Error Banner */}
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
                      There are {Object.keys(errors).length} field(s) that require your attention.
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
                      Personal and contact details of the primary investor / applicant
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
                          placeholder="Street Address Line 2 (Optional)"
                          maxLength={100}
                          value={streetAddress2}
                          onChange={(e) => setStreetAddress2(e.target.value)}
                          className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/50 text-[var(--ink)] text-sm focus:bg-white focus:border-[var(--red)] focus:outline-none"
                        />
                        <span className="text-[11px] text-slate-400 mt-0.5 block">
                          Street Address Line 2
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

                  {/* Phone, Cell, Email, Age */}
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
                            { value: "+971", label: "+971 (AE)" },
                            { value: "+966", label: "+966 (SA)" },
                            { value: "+1", label: "+1 (CA/US)" },
                            { value: "+44", label: "+44 (UK)" },
                            { value: "+91", label: "+91 (IN)" },
                            { value: "+880", label: "+880 (BD)" },
                            { value: "+974", label: "+974 (QA)" },
                            { value: "+65", label: "+65 (SG)" },
                            { value: "+61", label: "+61 (AU)" },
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
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase tracking-wider">
                        Office / Landline Phone
                      </label>
                      <input
                        type="tel"
                        placeholder="e.g. +92 42 35789000"
                        value={phoneNumber}
                        onChange={(e) => setPhoneNumber(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/50 text-[var(--ink)] text-sm focus:bg-white focus:outline-none focus:border-[var(--red)]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase tracking-wider">
                        Your Age
                      </label>
                      <input
                        type="number"
                        min="18"
                        max="90"
                        placeholder="e.g. 42"
                        value={age}
                        onChange={(e) => setAge(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/50 text-[var(--ink)] text-sm focus:bg-white focus:outline-none focus:border-[var(--red)]"
                      />
                    </div>

                    <div id="field-maritalStatus">
                      <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase tracking-wider">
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

                  {/* Choice of Residence or Direct Citizenship Program */}
                  <div id="field-choiceOfProgram" className="pt-2">
                    <label className="block text-xs font-bold text-slate-700 mb-3 uppercase tracking-wider">
                      Choice of Residence or Direct Citizenship Program <span className="text-[var(--red)]">*</span>
                    </label>
                    <div className="space-y-2.5 max-h-96 overflow-y-auto p-4 rounded-2xl border border-slate-200 bg-slate-50/40 divide-y divide-slate-100">
                      {residencePrograms.map((prog) => {
                        const isChecked = choiceOfProgram === prog.val;
                        return (
                          <label
                            key={prog.id}
                            className={`flex items-start gap-3 p-3 rounded-xl cursor-pointer transition-all ${
                              isChecked
                                ? "bg-red-50/80 border border-[var(--red)] text-[var(--ink)]"
                                : "hover:bg-white text-slate-700"
                            }`}
                          >
                            <input
                              type="radio"
                              name="choiceOfProgram"
                              value={prog.val}
                              checked={isChecked}
                              onChange={(e) => {
                                setChoiceOfProgram(e.target.value);
                                if (errors.choiceOfProgram)
                                  setErrors({ ...errors, choiceOfProgram: "" });
                              }}
                              className="mt-1 accent-[var(--red)] w-4 h-4 cursor-pointer flex-shrink-0"
                            />
                            <div className="text-xs">
                              <span className="font-bold block text-slate-900">{prog.title}</span>
                              <span className="text-slate-500 text-[11px] leading-tight">
                                {prog.detail}
                              </span>
                            </div>
                          </label>
                        );
                      })}
                    </div>
                    {errors.choiceOfProgram && (
                      <p className="text-xs text-red-600 mt-2 font-semibold">
                        {errors.choiceOfProgram}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* ------------------------------------------------------------ */}
              {/* SECTION 2: BUSINESS / MANAGEMENT EXPERIENCE                  */}
              {/* ------------------------------------------------------------ */}
              <div className="bg-white rounded-3xl p-6 sm:p-8 md:p-10 border border-slate-200/90 shadow-sm">
                <div className="flex items-start gap-3.5 pb-4 mb-6 border-b border-slate-100">
                  <span className="w-8 h-8 rounded-xl bg-red-100 text-[var(--red)] font-extrabold flex items-center justify-center text-sm flex-shrink-0 -mt-0.5">
                    2
                  </span>
                  <div className="min-w-0 flex-1">
                    <h2 className="text-lg sm:text-xl font-extrabold text-[var(--ink)] leading-snug !m-0">
                      Business / Senior Management Experience
                    </h2>
                    <p className="text-xs text-[var(--mut)] mt-1 !m-0">
                      Corporate background, business ownership, and executive management history
                    </p>
                  </div>
                </div>

                <div className="space-y-5">
                  <div id="field-businessName">
                    <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase tracking-wider">
                      Name of Business / Employer <span className="text-[var(--red)]">*</span>
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Apex Global Technologies Ltd."
                      value={businessName}
                      onChange={(e) => {
                        setBusinessName(e.target.value);
                        if (errors.businessName) setErrors({ ...errors, businessName: "" });
                      }}
                      className={`w-full px-4 py-3 rounded-xl border bg-slate-50/50 text-[var(--ink)] text-sm transition-all focus:bg-white focus:outline-none ${
                        errors.businessName
                          ? "border-red-500 ring-2 ring-red-200"
                          : "border-slate-200 focus:border-[var(--red)]"
                      }`}
                    />
                    {errors.businessName && (
                      <p className="text-xs text-red-600 mt-1 font-semibold">
                        {errors.businessName}
                      </p>
                    )}
                  </div>

                  {/* Business Address */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-2 uppercase tracking-wider">
                      Business / Employer Address
                    </label>
                    <div className="space-y-3">
                      <input
                        type="text"
                        placeholder="Business Street Address Line 1"
                        value={bizStreet1}
                        onChange={(e) => setBizStreet1(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/50 text-[var(--ink)] text-sm focus:bg-white focus:outline-none focus:border-[var(--red)]"
                      />
                      <input
                        type="text"
                        placeholder="Street Address Line 2"
                        value={bizStreet2}
                        onChange={(e) => setBizStreet2(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/50 text-[var(--ink)] text-sm focus:bg-white focus:outline-none focus:border-[var(--red)]"
                      />
                      <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                        <input
                          type="text"
                          placeholder="City"
                          value={bizCity}
                          onChange={(e) => setBizCity(e.target.value)}
                          className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/50 text-[var(--ink)] text-sm focus:bg-white focus:outline-none"
                        />
                        <input
                          type="text"
                          placeholder="State / Province"
                          value={bizState}
                          onChange={(e) => setBizState(e.target.value)}
                          className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/50 text-[var(--ink)] text-sm focus:bg-white focus:outline-none"
                        />
                        <input
                          type="text"
                          placeholder="Postal Code"
                          value={bizPostal}
                          onChange={(e) => setBizPostal(e.target.value)}
                          className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/50 text-[var(--ink)] text-sm focus:bg-white focus:outline-none"
                        />
                        <input
                          type="text"
                          placeholder="Country"
                          value={bizCountry}
                          onChange={(e) => setBizCountry(e.target.value)}
                          className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/50 text-[var(--ink)] text-sm focus:bg-white focus:outline-none"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div id="field-typeOfBusiness">
                      <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase tracking-wider">
                        Type of Business / Industry <span className="text-[var(--red)]">*</span>
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Manufacturing / IT / Real Estate / Trading"
                        value={typeOfBusiness}
                        onChange={(e) => {
                          setTypeOfBusiness(e.target.value);
                          if (errors.typeOfBusiness) setErrors({ ...errors, typeOfBusiness: "" });
                        }}
                        className={`w-full px-4 py-3 rounded-xl border bg-slate-50/50 text-[var(--ink)] text-sm transition-all focus:bg-white focus:outline-none ${
                          errors.typeOfBusiness
                            ? "border-red-500 ring-2 ring-red-200"
                            : "border-slate-200 focus:border-[var(--red)]"
                        }`}
                      />
                      {errors.typeOfBusiness && (
                        <p className="text-xs text-red-600 mt-1 font-semibold">
                          {errors.typeOfBusiness}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase tracking-wider">
                        Year Established
                      </label>
                      <input
                        type="number"
                        placeholder="e.g. 2012"
                        value={yearEstablished}
                        onChange={(e) => setYearEstablished(e.target.value)}
                        className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/50 text-[var(--ink)] text-sm focus:bg-white focus:outline-none focus:border-[var(--red)]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div id="field-positionInCompany">
                      <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase tracking-wider">
                        Position in Company <span className="text-[var(--red)]">*</span>
                      </label>
                      <CustomSelect
                        value={positionInCompany}
                        onChange={(val) => {
                          setPositionInCompany(val);
                          if (errors.positionInCompany)
                            setErrors({ ...errors, positionInCompany: "" });
                        }}
                        placeholder="Please Select Position"
                        options={[
                          { value: "Sole Proprietor", label: "Sole Proprietor" },
                          { value: "Director", label: "Director / CEO" },
                          { value: "Partner", label: "Partner" },
                          {
                            value: "Senior Executive / Manager",
                            label: "Senior Executive / Manager",
                          },
                        ]}
                      />
                      {errors.positionInCompany && (
                        <p className="text-xs text-red-600 mt-1 font-semibold">
                          {errors.positionInCompany}
                        </p>
                      )}
                    </div>

                    <div id="field-ownershipPercentage">
                      <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase tracking-wider">
                        % of Ownership <span className="text-[var(--red)]">*</span>
                      </label>
                      <input
                        type="number"
                        min="0"
                        max="100"
                        placeholder="e.g. 50 (put 0 if employee)"
                        value={ownershipPercentage}
                        onChange={(e) => {
                          setOwnershipPercentage(e.target.value);
                          if (errors.ownershipPercentage)
                            setErrors({ ...errors, ownershipPercentage: "" });
                        }}
                        className={`w-full px-4 py-3 rounded-xl border bg-slate-50/50 text-[var(--ink)] text-sm transition-all focus:bg-white focus:outline-none ${
                          errors.ownershipPercentage
                            ? "border-red-500 ring-2 ring-red-200"
                            : "border-slate-200 focus:border-[var(--red)]"
                        }`}
                      />
                      {errors.ownershipPercentage && (
                        <p className="text-xs text-red-600 mt-1 font-semibold">
                          {errors.ownershipPercentage}
                        </p>
                      )}
                      <span className="text-[11px] text-slate-400 mt-0.5 block">
                        Put 0 if you are a corporate employee
                      </span>
                    </div>

                    <div id="field-employeesSupervised">
                      <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase tracking-wider">
                        # of Employees Supervised <span className="text-[var(--red)]">*</span>
                      </label>
                      <input
                        type="number"
                        min="0"
                        placeholder="e.g. 15"
                        value={employeesSupervised}
                        onChange={(e) => {
                          setEmployeesSupervised(e.target.value);
                          if (errors.employeesSupervised)
                            setErrors({ ...errors, employeesSupervised: "" });
                        }}
                        className={`w-full px-4 py-3 rounded-xl border bg-slate-50/50 text-[var(--ink)] text-sm transition-all focus:bg-white focus:outline-none ${
                          errors.employeesSupervised
                            ? "border-red-500 ring-2 ring-red-200"
                            : "border-slate-200 focus:border-[var(--red)]"
                        }`}
                      />
                      {errors.employeesSupervised && (
                        <p className="text-xs text-red-600 mt-1 font-semibold">
                          {errors.employeesSupervised}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* ------------------------------------------------------------ */}
              {/* SECTION 3: NET WORTH IN US DOLLARS (ASSETS & LIABILITIES)     */}
              {/* ------------------------------------------------------------ */}
              <div className="bg-white rounded-3xl p-6 sm:p-8 md:p-10 border border-slate-200/90 shadow-sm">
                <div className="flex items-start gap-3.5 pb-4 mb-6 border-b border-slate-100">
                  <span className="w-8 h-8 rounded-xl bg-red-100 text-[var(--red)] font-extrabold flex items-center justify-center text-sm flex-shrink-0 -mt-0.5">
                    3
                  </span>
                  <div className="min-w-0 flex-1">
                    <h2 className="text-lg sm:text-xl font-extrabold text-[var(--ink)] leading-snug !m-0">
                      Indicate Your Net Worth in US Dollars
                    </h2>
                    <p className="text-xs text-[var(--mut)] mt-1 !m-0">
                      Total value of all your assets (real estate, cash, savings, equities) minus liabilities
                    </p>
                  </div>
                </div>

                {/* Part A: Assets */}
                <div className="mb-8">
                  <h3 className="text-sm font-extrabold text-[var(--red)] uppercase tracking-wider mb-4">
                    A: Assets (US Dollars)
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div id="field-cashUsd">
                      <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase tracking-wider">
                        1. Cash &amp; Bank Deposits (US$) <span className="text-[var(--red)]">*</span>
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. 50,000"
                        value={cashUsd}
                        onChange={(e) => {
                          setCashUsd(e.target.value);
                          calcTotalAssets(
                            e.target.value,
                            propertiesUsd,
                            stocksUsd,
                            businessValueUsd,
                            otherAssetsUsd
                          );
                          if (errors.cashUsd) setErrors({ ...errors, cashUsd: "" });
                        }}
                        className={`w-full px-4 py-3 rounded-xl border bg-slate-50/50 text-[var(--ink)] text-sm transition-all focus:bg-white focus:outline-none ${
                          errors.cashUsd
                            ? "border-red-500 ring-2 ring-red-200"
                            : "border-slate-200 focus:border-[var(--red)]"
                        }`}
                      />
                      {errors.cashUsd && (
                        <p className="text-xs text-red-600 mt-1 font-semibold">{errors.cashUsd}</p>
                      )}
                    </div>

                    <div id="field-propertiesUsd">
                      <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase tracking-wider">
                        2. Value of all Properties (US$) <span className="text-[var(--red)]">*</span>
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. 775,000"
                        value={propertiesUsd}
                        onChange={(e) => {
                          setPropertiesUsd(e.target.value);
                          calcTotalAssets(
                            cashUsd,
                            e.target.value,
                            stocksUsd,
                            businessValueUsd,
                            otherAssetsUsd
                          );
                          if (errors.propertiesUsd) setErrors({ ...errors, propertiesUsd: "" });
                        }}
                        className={`w-full px-4 py-3 rounded-xl border bg-slate-50/50 text-[var(--ink)] text-sm transition-all focus:bg-white focus:outline-none ${
                          errors.propertiesUsd
                            ? "border-red-500 ring-2 ring-red-200"
                            : "border-slate-200 focus:border-[var(--red)]"
                        }`}
                      />
                      {errors.propertiesUsd && (
                        <p className="text-xs text-red-600 mt-1 font-semibold">
                          {errors.propertiesUsd}
                        </p>
                      )}
                      <span className="text-[11px] text-slate-400 mt-0.5 block">
                        Owned by you and your spouse (if applicable)
                      </span>
                    </div>

                    <div id="field-stocksUsd">
                      <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase tracking-wider">
                        3. Public Stocks &amp; Passive Investments (US$) <span className="text-[var(--red)]">*</span>
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. 120,000"
                        value={stocksUsd}
                        onChange={(e) => {
                          setStocksUsd(e.target.value);
                          calcTotalAssets(
                            cashUsd,
                            propertiesUsd,
                            e.target.value,
                            businessValueUsd,
                            otherAssetsUsd
                          );
                          if (errors.stocksUsd) setErrors({ ...errors, stocksUsd: "" });
                        }}
                        className={`w-full px-4 py-3 rounded-xl border bg-slate-50/50 text-[var(--ink)] text-sm transition-all focus:bg-white focus:outline-none ${
                          errors.stocksUsd
                            ? "border-red-500 ring-2 ring-red-200"
                            : "border-slate-200 focus:border-[var(--red)]"
                        }`}
                      />
                      {errors.stocksUsd && (
                        <p className="text-xs text-red-600 mt-1 font-semibold">{errors.stocksUsd}</p>
                      )}
                    </div>

                    <div id="field-businessValueUsd">
                      <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase tracking-wider">
                        4. Market Value of Business (US$) <span className="text-[var(--red)]">*</span>
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. 450,000"
                        value={businessValueUsd}
                        onChange={(e) => {
                          setBusinessValueUsd(e.target.value);
                          calcTotalAssets(
                            cashUsd,
                            propertiesUsd,
                            stocksUsd,
                            e.target.value,
                            otherAssetsUsd
                          );
                          if (errors.businessValueUsd)
                            setErrors({ ...errors, businessValueUsd: "" });
                        }}
                        className={`w-full px-4 py-3 rounded-xl border bg-slate-50/50 text-[var(--ink)] text-sm transition-all focus:bg-white focus:outline-none ${
                          errors.businessValueUsd
                            ? "border-red-500 ring-2 ring-red-200"
                            : "border-slate-200 focus:border-[var(--red)]"
                        }`}
                      />
                      {errors.businessValueUsd && (
                        <p className="text-xs text-red-600 mt-1 font-semibold">
                          {errors.businessValueUsd}
                        </p>
                      )}
                    </div>

                    <div id="field-otherAssetsUsd" className="sm:col-span-2">
                      <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase tracking-wider">
                        5. Pensions, Provident Funds &amp; Other Assets (US$) <span className="text-[var(--red)]">*</span>
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. 75,000 (Also mention short description)"
                        value={otherAssetsUsd}
                        onChange={(e) => {
                          setOtherAssetsUsd(e.target.value);
                          calcTotalAssets(
                            cashUsd,
                            propertiesUsd,
                            stocksUsd,
                            businessValueUsd,
                            e.target.value
                          );
                          if (errors.otherAssetsUsd) setErrors({ ...errors, otherAssetsUsd: "" });
                        }}
                        className={`w-full px-4 py-3 rounded-xl border bg-slate-50/50 text-[var(--ink)] text-sm transition-all focus:bg-white focus:outline-none ${
                          errors.otherAssetsUsd
                            ? "border-red-500 ring-2 ring-red-200"
                            : "border-slate-200 focus:border-[var(--red)]"
                        }`}
                      />
                      {errors.otherAssetsUsd && (
                        <p className="text-xs text-red-600 mt-1 font-semibold">
                          {errors.otherAssetsUsd}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Total Assets Summary Box */}
                  <div
                    id="field-totalAssetsUsd"
                    className="mt-4 p-4 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3"
                  >
                    <div>
                      <span className="text-xs font-extrabold uppercase tracking-wider text-slate-700 block">
                        Total Assets (1 + 2 + 3 + 4 + 5) <span className="text-[var(--red)]">*</span>
                      </span>
                      <span className="text-[11px] text-slate-500">
                        Automatically sums all assets above or enter custom verified figure
                      </span>
                    </div>
                    <div className="relative w-full sm:w-64">
                      <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 font-bold">
                        US$
                      </span>
                      <input
                        type="text"
                        value={totalAssetsUsd}
                        onChange={(e) => setTotalAssetsUsd(e.target.value)}
                        placeholder="0.00"
                        className="w-full pl-12 pr-4 py-2.5 rounded-xl border border-slate-300 bg-white text-base font-extrabold text-[var(--ink)] focus:outline-none focus:border-[var(--red)]"
                      />
                    </div>
                  </div>
                </div>

                {/* Part B: Liabilities */}
                <div className="pt-6 border-t border-slate-100">
                  <h3 className="text-sm font-extrabold text-[var(--red)] uppercase tracking-wider mb-4">
                    B: Liabilities (US Dollars)
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div id="field-mortgagesUsd">
                      <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase tracking-wider">
                        1. Mortgages (US$) <span className="text-[var(--red)]">*</span>
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. 150,000 (put 0 if none)"
                        value={mortgagesUsd}
                        onChange={(e) => {
                          setMortgagesUsd(e.target.value);
                          calcTotalLiabilities(e.target.value, personalLoansUsd);
                          if (errors.mortgagesUsd) setErrors({ ...errors, mortgagesUsd: "" });
                        }}
                        className={`w-full px-4 py-3 rounded-xl border bg-slate-50/50 text-[var(--ink)] text-sm transition-all focus:bg-white focus:outline-none ${
                          errors.mortgagesUsd
                            ? "border-red-500 ring-2 ring-red-200"
                            : "border-slate-200 focus:border-[var(--red)]"
                        }`}
                      />
                      {errors.mortgagesUsd && (
                        <p className="text-xs text-red-600 mt-1 font-semibold">
                          {errors.mortgagesUsd}
                        </p>
                      )}
                    </div>

                    <div id="field-personalLoansUsd">
                      <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase tracking-wider">
                        2. Personal / Other Loans or Debts (US$) <span className="text-[var(--red)]">*</span>
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. 20,000 (put 0 if none)"
                        value={personalLoansUsd}
                        onChange={(e) => {
                          setPersonalLoansUsd(e.target.value);
                          calcTotalLiabilities(mortgagesUsd, e.target.value);
                          if (errors.personalLoansUsd) setErrors({ ...errors, personalLoansUsd: "" });
                        }}
                        className={`w-full px-4 py-3 rounded-xl border bg-slate-50/50 text-[var(--ink)] text-sm transition-all focus:bg-white focus:outline-none ${
                          errors.personalLoansUsd
                            ? "border-red-500 ring-2 ring-red-200"
                            : "border-slate-200 focus:border-[var(--red)]"
                        }`}
                      />
                      {errors.personalLoansUsd && (
                        <p className="text-xs text-red-600 mt-1 font-semibold">
                          {errors.personalLoansUsd}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Total Liabilities Summary Box */}
                  <div
                    id="field-totalLiabilitiesUsd"
                    className="mt-4 p-4 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3"
                  >
                    <div>
                      <span className="text-xs font-extrabold uppercase tracking-wider text-slate-700 block">
                        Total Liabilities (1 + 2) <span className="text-[var(--red)]">*</span>
                      </span>
                      <span className="text-[11px] text-slate-500">
                        Sum of all mortgages, commercial loans, and personal debts
                      </span>
                    </div>
                    <div className="relative w-full sm:w-64">
                      <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 font-bold">
                        US$
                      </span>
                      <input
                        type="text"
                        value={totalLiabilitiesUsd}
                        onChange={(e) => setTotalLiabilitiesUsd(e.target.value)}
                        placeholder="0.00"
                        className="w-full pl-12 pr-4 py-2.5 rounded-xl border border-slate-300 bg-white text-base font-extrabold text-[var(--ink)] focus:outline-none focus:border-[var(--red)]"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* ------------------------------------------------------------ */}
              {/* SECTION 4: CONTRIBUTION DETAILS, SPEED & PREFERENCES         */}
              {/* ------------------------------------------------------------ */}
              <div className="bg-white rounded-3xl p-6 sm:p-8 md:p-10 border border-slate-200/90 shadow-sm">
                <div className="flex items-start gap-3.5 pb-4 mb-6 border-b border-slate-100">
                  <span className="w-8 h-8 rounded-xl bg-red-100 text-[var(--red)] font-extrabold flex items-center justify-center text-sm flex-shrink-0 -mt-0.5">
                    4
                  </span>
                  <div className="min-w-0 flex-1">
                    <h2 className="text-lg sm:text-xl font-extrabold text-[var(--ink)] leading-snug !m-0">
                      Contribution Amount &amp; Strategic Preferences
                    </h2>
                    <p className="text-xs text-[var(--mut)] mt-1 !m-0">
                      Financing options, target timeline, mobility, and relocation requirements
                    </p>
                  </div>
                </div>

                <div className="space-y-6">
                  {/* Contribution Amount */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase tracking-wider">
                      Indicate how much you are willing to contribute for a family of four (US$)
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. US$250,000 / US$500,000"
                      value={contributionAmountUsd}
                      onChange={(e) => setContributionAmountUsd(e.target.value)}
                      className="w-full sm:w-1/2 px-4 py-3 rounded-xl border border-slate-200 bg-slate-50/50 text-[var(--ink)] text-sm focus:bg-white focus:outline-none focus:border-[var(--red)]"
                    />
                  </div>

                  {/* Contribution Type Checkboxes */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-2 uppercase tracking-wider">
                      Indicate the type of contribution you would like to make
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      {["Donation", "Government bonds", "Real estate", "Project"].map((t) => {
                        const isChecked = contributionTypes.includes(t);
                        return (
                          <label
                            key={t}
                            onClick={() => toggleContributionType(t)}
                            className={`flex items-center gap-2 p-3 rounded-xl border text-xs font-bold cursor-pointer select-none transition-all ${
                              isChecked
                                ? "bg-red-50 border-[var(--red)] text-[var(--red)]"
                                : "border-slate-200 bg-white hover:border-slate-300 text-slate-700"
                            }`}
                          >
                            <input
                              type="checkbox"
                              checked={isChecked}
                              onChange={() => {}}
                              className="accent-[var(--red)]"
                            />
                            <span>{t}</span>
                          </label>
                        );
                      })}
                    </div>
                  </div>

                  {/* Financing Radio */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-2 uppercase tracking-wider">
                      Indicate if you would like to finance the required contribution
                    </label>
                    <div className="flex gap-4">
                      {["yes", "No"].map((opt) => (
                        <label
                          key={opt}
                          className={`flex items-center gap-2 px-5 py-2.5 rounded-xl border text-xs font-bold cursor-pointer transition-all ${
                            financingNeeded === opt
                              ? "bg-red-50 border-[var(--red)] text-[var(--red)]"
                              : "border-slate-200 bg-white text-slate-700"
                          }`}
                        >
                          <input
                            type="radio"
                            name="financingNeeded"
                            value={opt}
                            checked={financingNeeded === opt}
                            onChange={(e) => setFinancingNeeded(e.target.value)}
                            className="accent-[var(--red)]"
                          />
                          <span>{opt === "yes" ? "Yes" : "No"}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Speed Importance */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-2 uppercase tracking-wider">
                      Speed: How important is the timeline to obtain citizenship / residency?
                    </label>
                    <div className="flex flex-wrap gap-3">
                      {["Very important", "Somewhat important", "Not important at all"].map(
                        (speed) => (
                          <label
                            key={speed}
                            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border text-xs font-bold cursor-pointer transition-all ${
                              speedImportance === speed
                                ? "bg-red-50 border-[var(--red)] text-[var(--red)]"
                                : "border-slate-200 bg-white text-slate-700"
                            }`}
                          >
                            <input
                              type="radio"
                              name="speedImportance"
                              value={speed}
                              checked={speedImportance === speed}
                              onChange={(e) => setSpeedImportance(e.target.value)}
                              className="accent-[var(--red)]"
                            />
                            <span>{speed}</span>
                          </label>
                        )
                      )}
                    </div>
                  </div>

                  {/* Relocation */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-2 uppercase tracking-wider">
                      Relocation: Is physical relocation to fulfill residency requirements an option?
                    </label>
                    <div className="flex gap-4">
                      {["yes", "No"].map((opt) => (
                        <label
                          key={opt}
                          className={`flex items-center gap-2 px-5 py-2.5 rounded-xl border text-xs font-bold cursor-pointer transition-all ${
                            relocationOption === opt
                              ? "bg-red-50 border-[var(--red)] text-[var(--red)]"
                              : "border-slate-200 bg-white text-slate-700"
                          }`}
                        >
                          <input
                            type="radio"
                            name="relocationOption"
                            value={opt}
                            checked={relocationOption === opt}
                            onChange={(e) => setRelocationOption(e.target.value)}
                            className="accent-[var(--red)]"
                          />
                          <span>{opt === "yes" ? "Yes" : "No"}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Mobility Checkboxes */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-2 uppercase tracking-wider">
                      Mobility: Countries and regions you would like to travel to visa-free
                    </label>
                    <div className="flex flex-wrap gap-3">
                      {["Canada", "USA", "Europe (Schengen zone)"].map((c) => {
                        const isChecked = mobilityCountries.includes(c);
                        return (
                          <label
                            key={c}
                            onClick={() => toggleMobility(c)}
                            className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border text-xs font-bold cursor-pointer select-none transition-all ${
                              isChecked
                                ? "bg-red-50 border-[var(--red)] text-[var(--red)]"
                                : "border-slate-200 bg-white text-slate-700"
                            }`}
                          >
                            <input
                              type="checkbox"
                              checked={isChecked}
                              onChange={() => {}}
                              className="accent-[var(--red)]"
                            />
                            <span>{c}</span>
                          </label>
                        );
                      })}
                    </div>
                  </div>

                  {/* Simplicity & Quality of Life */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-2 uppercase tracking-wider">
                        Simplicity: How important is a simple procedure?
                      </label>
                      <CustomSelect
                        value={simplicityImportance}
                        onChange={setSimplicityImportance}
                        placeholder="Please Select"
                        options={[
                          { value: "Very important", label: "Very important" },
                          { value: "Somewhat important", label: "Somewhat important" },
                          { value: "Not important at all", label: "Not important at all" },
                        ]}
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-2 uppercase tracking-wider">
                        Quality of Life: How important is quality of life?
                      </label>
                      <CustomSelect
                        value={qualityOfLifeImportance}
                        onChange={setQualityOfLifeImportance}
                        placeholder="Please Select"
                        options={[
                          { value: "Very important", label: "Very important" },
                          { value: "Somewhat important", label: "Somewhat important" },
                          { value: "Not important at all", label: "Not important at all" },
                        ]}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* ------------------------------------------------------------ */}
              {/* SECTION 5: FAMILY MEMBERS & CANADIAN RELATIVES               */}
              {/* ------------------------------------------------------------ */}
              <div className="bg-white rounded-3xl p-6 sm:p-8 md:p-10 border border-slate-200/90 shadow-sm">
                <div className="flex items-start gap-3.5 pb-4 mb-6 border-b border-slate-100">
                  <span className="w-8 h-8 rounded-xl bg-red-100 text-[var(--red)] font-extrabold flex items-center justify-center text-sm flex-shrink-0 -mt-0.5">
                    5
                  </span>
                  <div className="min-w-0 flex-1">
                    <h2 className="text-lg sm:text-xl font-extrabold text-[var(--ink)] leading-snug !m-0">
                      Family Members &amp; Connections in Canada
                    </h2>
                    <p className="text-xs text-[var(--mut)] mt-1 !m-0">
                      Accompanying dependent family members and Canadian relative ties
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase tracking-wider">
                      Number of Kids 21 or younger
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
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase tracking-wider">
                      Number of Kids 22 or older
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

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5 uppercase tracking-wider">
                      Do you have relatives in Canada?
                    </label>
                    <CustomSelect
                      value={hasRelativesInCanada}
                      onChange={setHasRelativesInCanada}
                      placeholder="Please Select"
                      options={[
                        { value: "Yes", label: "Yes" },
                        { value: "No", label: "No" },
                      ]}
                    />
                  </div>
                </div>
              </div>

              {/* ------------------------------------------------------------ */}
              {/* SECTION 6: REFERRAL                                          */}
              {/* ------------------------------------------------------------ */}
              <div className="bg-white rounded-3xl p-6 sm:p-8 md:p-10 border border-slate-200/90 shadow-sm">
                <div className="flex items-start gap-3.5 pb-4 mb-6 border-b border-slate-100">
                  <span className="w-8 h-8 rounded-xl bg-red-100 text-[var(--red)] font-extrabold flex items-center justify-center text-sm flex-shrink-0 -mt-0.5">
                    6
                  </span>
                  <div className="min-w-0 flex-1">
                    <h2 className="text-lg sm:text-xl font-extrabold text-[var(--ink)] leading-snug !m-0">
                      How Did You Hear About Us?
                    </h2>
                    <p className="text-xs text-[var(--mut)] mt-1 !m-0">
                      Select all sources that led you to Suncore Immigration Solutions
                    </p>
                  </div>
                </div>

                <div id="field-howDidYouHear">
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
              </div>

              {/* Submit Action Card */}
              <div className="bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 rounded-3xl p-8 sm:p-10 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6">
                <div>
                  <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-widest text-red-400 mb-1">
                    <span>🍁</span>
                    <span>Executive Investor Assessment Review</span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-white">
                    Submit Business &amp; Investor Assessment
                  </h3>
                  <p className="text-slate-300 text-xs sm:text-sm mt-1 max-w-lg leading-relaxed">
                    By submitting, your corporate credentials and net worth profile are evaluated strictly
                    under Canadian CICC professional regulations by our Toronto &amp; Calgary senior partners.
                  </p>
                </div>

                <div className="w-full md:w-auto flex-shrink-0">
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full md:w-auto px-8 py-4 rounded-xl bg-[var(--red)] hover:bg-[var(--red2)] text-white font-extrabold text-sm sm:text-base shadow-xl shadow-red-500/30 hover:shadow-2xl hover:-translate-y-0.5 active:translate-y-0 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                  >
                    {loading ? (
                      <span>Validating &amp; Submitting...</span>
                    ) : (
                      <>
                        <span>Submit Business Assessment</span>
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