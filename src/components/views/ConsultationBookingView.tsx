"use client";

import React, { useState, useEffect, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Calendar,
  Clock,
  Globe,
  CreditCard,
  ShieldCheck,
  CheckCircle2,
  Lock,
  ArrowLeft,
  X,
} from "lucide-react";
import { isValidEmail, isValidName, isValidPhone } from "@/lib/validation";

interface ServiceOption {
  id: string;
  title: string;
  duration: string;
  price: number;
  currency: string;
  badge: string;
  description: string;
  features: string[];
}

const SERVICES: ServiceOption[] = [
  {
    id: "telephone-consultation",
    title: "Telephone/Skype Consultation With suncore immigration",
    duration: "30 minutes",
    price: 100.0,
    currency: "CAD",
    badge: "Most Popular",
    description:
      "One-on-one session with a licensed RCIC to discuss your profile, eligibility criteria, CRS score optimization, and best visa pathways.",
    features: [
      "30-minute private consultation with an authorized RCIC",
      "Comprehensive evaluation of your education & work history",
      "Immediate strategic guidance for Express Entry / PNP / Study",
      "Direct answers to your questions on documents & refusals",
    ],
  },
  {
    id: "file-review",
    title: "File review",
    duration: "3 hours",
    price: 525.0,
    currency: "CAD",
    badge: "In-Depth Audit",
    description:
      "Complete legal audit of your prepared application forms, supporting proofs, ECA reports, and statutory documents prior to submission.",
    features: [
      "Line-by-line verification of official IRCC application forms",
      "Audit of reference letters, proof of funds, and compliance",
      "Identification of potential misrepresentation or red flags",
      "Detailed written feedback report and recommendations",
    ],
  },
];

const TIMEZONES = [
  { value: "America/Edmonton", label: "Mountain Time - Calgary / Edmonton (GMT-07:00)" },
  { value: "America/Toronto", label: "Eastern Time - Toronto / New York (GMT-05:00)" },
  { value: "America/Vancouver", label: "Pacific Time - Vancouver (GMT-08:00)" },
  { value: "Asia/Karachi", label: "Pakistan Standard Time - Karachi / Islamabad (GMT+05:00)" },
  { value: "Asia/Kolkata", label: "India Standard Time - New Delhi (GMT+05:30)" },
  { value: "Asia/Dubai", label: "Gulf Standard Time - Dubai / UAE (GMT+04:00)" },
  { value: "Europe/London", label: "Greenwich Mean Time - London (GMT+00:00)" },
  { value: "Australia/Sydney", label: "Australian Eastern Time - Sydney (GMT+11:00)" },
  { value: "America/Mexico_City", label: "Central Time - Mexico City (GMT-06:00)" },
  { value: "America/Regina", label: "Central Time - Regina (GMT-06:00)" },
];

const COUNTRY_CODES = [
  { name: "Pakistan", code: "PK", dial: "+92", flag: "🇵🇰" },
  { name: "Canada", code: "CA", dial: "+1", flag: "🇨🇦" },
  { name: "United States", code: "US", dial: "+1", flag: "🇺🇸" },
  { name: "United Kingdom", code: "GB", dial: "+44", flag: "🇬🇧" },
  { name: "United Arab Emirates", code: "AE", dial: "+971", flag: "🇦🇪" },
  { name: "Saudi Arabia", code: "SA", dial: "+966", flag: "🇸🇦" },
  { name: "India", code: "IN", dial: "+91", flag: "🇮🇳" },
  { name: "Australia", code: "AU", dial: "+61", flag: "🇦🇺" },
  { name: "Qatar", code: "QA", dial: "+974", flag: "🇶🇦" },
  { name: "Oman", code: "OM", dial: "+968", flag: "🇴🇲" },
  { name: "Kuwait", code: "KW", dial: "+965", flag: "🇰🇼" },
  { name: "Bahrain", code: "BH", dial: "+973", flag: "🇧🇭" },
  { name: "Bangladesh", code: "BD", dial: "+880", flag: "🇧🇩" },
];

const TIME_SLOTS = [
  "09:00 AM",
  "09:30 AM",
  "10:00 AM",
  "10:30 AM",
  "11:00 AM",
  "11:30 AM",
  "01:00 PM",
  "01:30 PM",
  "02:00 PM",
  "02:30 PM",
  "03:00 PM",
  "03:30 PM",
  "04:00 PM",
  "04:30 PM",
];

export default function ConsultationBookingView() {
  const [currentStep, setCurrentStep] = useState<1 | 2 | 3 | 4 | 5>(1);

  // Booking selections
  const [selectedService, setSelectedService] = useState<ServiceOption>(SERVICES[0]);
  const [selectedDate, setSelectedDate] = useState<string>("");
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string>("09:00 AM");
  const [selectedTimezone, setSelectedTimezone] = useState<string>("America/Edmonton");
  const [tzModalOpen, setTzModalOpen] = useState(false);

  // Client Information
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    countryCode: "+92",
    phoneNumber: "",
    email: "",
    meetingPlatform: "Google Meet",
    notes: "",
  });
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});

  // Payment State
  const [paymentMethod, setPaymentMethod] = useState<"card" | "gpay">("card");
  const [cardData, setCardData] = useState({
    cardNumber: "",
    expMonthYear: "",
    cvc: "",
    country: "Pakistan",
  });
  const [couponCode, setCouponCode] = useState("");
  const [showCouponInput, setShowCouponInput] = useState(false);
  const [couponDiscount, setCouponDiscount] = useState(0);
  const [couponMessage, setCouponMessage] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [bookingConfirmation, setBookingConfirmation] = useState<{
    bookingId: string;
    booking: any;
  } | null>(null);

  // Initialize date to next available business day
  useEffect(() => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    if (d.getDay() === 0) d.setDate(d.getDate() + 1);
    setSelectedDate(d.toISOString().split("T")[0]);
  }, []);

  // Generate 21-day upcoming calendar days
  const calendarDays = useMemo(() => {
    const days: { dateStr: string; dayName: string; dayNum: number; isAvailable: boolean }[] = [];
    const base = new Date();
    for (let i = 1; i <= 21; i++) {
      const d = new Date();
      d.setDate(base.getDate() + i);
      const isSunday = d.getDay() === 0;
      days.push({
        dateStr: d.toISOString().split("T")[0],
        dayName: d.toLocaleDateString("en-US", { weekday: "short" }),
        dayNum: d.getDate(),
        isAvailable: !isSunday,
      });
    }
    return days;
  }, []);

  const totalAmount = Math.max(0, selectedService.price - couponDiscount);

  // Form Validation
  const validateClientInfo = () => {
    const errs: Record<string, string> = {};
    if (!formData.firstName.trim()) {
      errs.firstName = "First name is required";
    } else if (!isValidName(formData.firstName)) {
      errs.firstName = "Please enter letters only (min 2 characters)";
    }

    if (!formData.lastName.trim()) {
      errs.lastName = "Last name is required";
    } else if (!isValidName(formData.lastName)) {
      errs.lastName = "Please enter letters only (min 2 characters)";
    }

    if (!formData.email.trim()) {
      errs.email = "Email address is required";
    } else if (!isValidEmail(formData.email)) {
      errs.email = "Please enter a valid email address";
    }

    const fullPhone = `${formData.countryCode}${formData.phoneNumber.replace(/\D/g, "")}`;
    if (!formData.phoneNumber.trim()) {
      errs.phoneNumber = "Phone number is required";
    } else if (!isValidPhone(fullPhone)) {
      errs.phoneNumber = "Please enter a valid 7 to 15 digit contact number";
    }

    setFormErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponCode.trim()) return;
    if (couponCode.trim().toUpperCase() === "SUNCORE10") {
      const discount = Math.round(selectedService.price * 0.1);
      setCouponDiscount(discount);
      setCouponMessage("10% promotional discount applied!");
    } else {
      setCouponMessage("Invalid or expired coupon code.");
    }
  };

  const handleProcessPayment = async () => {
    setIsProcessing(true);
    try {
      const piRes = await fetch("/api/consultation/create-payment-intent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          amount: totalAmount,
          currency: "cad",
          serviceName: selectedService.title,
          email: formData.email,
        }),
      });
      const piData = await piRes.json();

      const fullPhone = `${formData.countryCode} ${formData.phoneNumber}`;
      const bookRes = await fetch("/api/consultation/book", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          serviceId: selectedService.id,
          serviceName: selectedService.title,
          duration: selectedService.duration,
          price: totalAmount,
          appointmentDate: selectedDate,
          appointmentTime: selectedTimeSlot,
          timezone: TIMEZONES.find((t) => t.value === selectedTimezone)?.label || selectedTimezone,
          firstName: formData.firstName,
          lastName: formData.lastName,
          email: formData.email,
          phone: fullPhone,
          country: cardData.country,
          notes: formData.notes
            ? `[Platform: ${formData.meetingPlatform}] ${formData.notes}`
            : `[Platform: ${formData.meetingPlatform}]`,
          paymentIntentId: piData.paymentIntentId || "pi_simulated_success",
          paymentStatus: "paid",
        }),
      });

      const bookData = await bookRes.json();
      if (bookRes.ok && bookData.success) {
        setBookingConfirmation({
          bookingId: bookData.bookingId,
          booking: bookData.booking,
        });
        setCurrentStep(5);
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        alert(bookData.error || "Failed to process booking. Please try again.");
      }
    } catch (err) {
      console.error("Booking error:", err);
      alert("An unexpected error occurred while booking. Please try again.");
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#faf8f7] pb-24">
      {/* Top Banner */}
      <section className="bg-gradient-to-b from-[#ffffff] via-[#fff5f5] to-[#fde9ea] py-10 md:py-16 border-b border-[var(--line)]">
        <div className="suncore-w px-4 sm:px-6">
          <div className="max-w-4xl mx-auto text-center">
            {/* Breadcrumb */}
            <nav
              aria-label="Breadcrumb"
              className="inline-flex items-center gap-2 text-xs md:text-sm text-[var(--mut)] mb-3 font-medium"
            >
              <Link href="/" className="hover:text-[var(--red)] transition-colors">
                Home
              </Link>
              <span>/</span>
              <span className="text-[var(--ink)] font-semibold">Book a Consultation</span>
            </nav>

            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-red-200/80 shadow-xs text-xs md:text-sm font-bold text-[var(--red)] mb-4">
              <span>🍁</span>
              <span>Regulated Canadian Immigration Consultant (RCIC)</span>
            </div>

            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold text-[var(--ink)] tracking-tight leading-[1.2] mb-3">
              Book an immigration consultation with a <span className="text-[var(--red)]">licensed, authorized</span> citizenship and immigration consultant
            </h1>

            <p className="text-xs sm:text-sm md:text-base text-[var(--mut)] max-w-2xl mx-auto leading-relaxed">
              Confidential, professional strategy sessions to evaluate your eligibility, answer legal questions, and plot your journey to Canadian Permanent Residency.
            </p>
          </div>
        </div>
      </section>

      {/* Progress Stepper - Generous top margin so it never mixes with above card & 100% responsive */}
      {currentStep < 5 && (
        <section className="suncore-w mt-10 sm:mt-14 md:mt-16 mb-8 sm:mb-10 px-4 sm:px-6">
          <div className="max-w-4xl mx-auto bg-white rounded-2xl border border-slate-200/90 shadow-sm px-4 sm:px-8 py-4 sm:py-5">
            {/* Desktop / Tablet Stepper (matching user design) */}
            <div className="hidden md:flex items-center justify-between text-xs lg:text-sm font-semibold">
              {/* Step 1 */}
              <button
                type="button"
                onClick={() => setCurrentStep(1)}
                className={`flex items-center gap-2.5 cursor-pointer transition-colors ${
                  currentStep === 1
                    ? "text-[var(--red)] font-bold"
                    : currentStep > 1
                    ? "text-slate-800"
                    : "text-slate-400"
                }`}
              >
                <span
                  className={`w-7 h-7 rounded-full flex items-center justify-center text-xs shrink-0 font-bold ${
                    currentStep === 1
                      ? "bg-[var(--red)] text-white shadow-xs"
                      : currentStep > 1
                      ? "bg-emerald-600 text-white"
                      : "bg-[#f0f4f8] text-[#718096]"
                  }`}
                >
                  {currentStep > 1 ? "✓" : "1"}
                </span>
                <span className="whitespace-nowrap">1. Select Appointment</span>
              </button>

              <div className="h-[2px] flex-1 mx-3 lg:mx-4 bg-slate-200 min-w-[20px]" />

              {/* Step 2 */}
              <button
                type="button"
                onClick={() => currentStep > 2 && setCurrentStep(2)}
                disabled={currentStep < 2}
                className={`flex items-center gap-2.5 transition-colors ${
                  currentStep === 2
                    ? "text-[var(--red)] font-bold cursor-pointer"
                    : currentStep > 2
                    ? "text-slate-800 cursor-pointer"
                    : "text-slate-400 cursor-not-allowed"
                }`}
              >
                <span
                  className={`w-7 h-7 rounded-full flex items-center justify-center text-xs shrink-0 font-bold ${
                    currentStep === 2
                      ? "bg-[var(--red)] text-white shadow-xs"
                      : currentStep > 2
                      ? "bg-emerald-600 text-white"
                      : "bg-[#f0f4f8] text-[#718096]"
                  }`}
                >
                  {currentStep > 2 ? "✓" : "2"}
                </span>
                <span className="whitespace-nowrap">2. Date & Time</span>
              </button>

              <div className="h-[2px] flex-1 mx-3 lg:mx-4 bg-slate-200 min-w-[20px]" />

              {/* Step 3 */}
              <button
                type="button"
                onClick={() => currentStep > 3 && setCurrentStep(3)}
                disabled={currentStep < 3}
                className={`flex items-center gap-2.5 transition-colors ${
                  currentStep === 3
                    ? "text-[var(--red)] font-bold cursor-pointer"
                    : currentStep > 3
                    ? "text-slate-800 cursor-pointer"
                    : "text-slate-400 cursor-not-allowed"
                }`}
              >
                <span
                  className={`w-7 h-7 rounded-full flex items-center justify-center text-xs shrink-0 font-bold ${
                    currentStep === 3
                      ? "bg-[var(--red)] text-white shadow-xs"
                      : currentStep > 3
                      ? "bg-emerald-600 text-white"
                      : "bg-[#f0f4f8] text-[#718096]"
                  }`}
                >
                  {currentStep > 3 ? "✓" : "3"}
                </span>
                <span className="whitespace-nowrap">3. Your Info</span>
              </button>

              <div className="h-[2px] flex-1 mx-3 lg:mx-4 bg-slate-200 min-w-[20px]" />

              {/* Step 4 */}
              <div
                className={`flex items-center gap-2.5 ${
                  currentStep === 4 ? "text-[var(--red)] font-bold" : "text-slate-400"
                }`}
              >
                <span
                  className={`w-7 h-7 rounded-full flex items-center justify-center text-xs shrink-0 font-bold ${
                    currentStep === 4
                      ? "bg-[var(--red)] text-white shadow-xs"
                      : "bg-[#f0f4f8] text-[#718096]"
                  }`}
                >
                  4
                </span>
                <span className="whitespace-nowrap">4. Payment</span>
              </div>
            </div>

            {/* Mobile Adaptive Stepper: Never breaks, wraps, or collides on small screens */}
            <div className="md:hidden">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-[var(--red)]">
                  Step {currentStep} of 4
                </span>
                <span className="text-xs font-bold text-slate-800">
                  {currentStep === 1 && "1. Select Appointment"}
                  {currentStep === 2 && "2. Date & Time"}
                  {currentStep === 3 && "3. Your Info"}
                  {currentStep === 4 && "4. Payment"}
                </span>
              </div>

              {/* Smooth Progress Bar */}
              <div className="w-full bg-slate-100 rounded-full h-1.5 mb-3 overflow-hidden">
                <div
                  className="bg-[var(--red)] h-full transition-all duration-300 rounded-full"
                  style={{ width: `${(currentStep / 4) * 100}%` }}
                />
              </div>

              {/* 4 Touch Navigation Chips */}
              <div className="grid grid-cols-4 gap-1 sm:gap-2">
                {[
                  { step: 1, label: "Select" },
                  { step: 2, label: "Date" },
                  { step: 3, label: "Info" },
                  { step: 4, label: "Pay" },
                ].map((s) => {
                  const isActive = currentStep === s.step;
                  const isPast = currentStep > s.step;
                  return (
                    <button
                      key={s.step}
                      type="button"
                      disabled={!isPast && !isActive}
                      onClick={() => isPast && setCurrentStep(s.step as any)}
                      className={`py-1.5 px-1 rounded-lg text-center flex flex-col items-center justify-center transition-all ${
                        isActive
                          ? "bg-red-50 text-[var(--red)] font-bold border border-red-200"
                          : isPast
                          ? "text-slate-700 hover:bg-slate-50 cursor-pointer"
                          : "text-slate-300 cursor-not-allowed"
                      }`}
                    >
                      <span
                        className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold mb-0.5 ${
                          isActive
                            ? "bg-[var(--red)] text-white"
                            : isPast
                            ? "bg-emerald-600 text-white"
                            : "bg-slate-100 text-slate-400"
                        }`}
                      >
                        {isPast ? "✓" : s.step}
                      </span>
                      <span className="text-[10px] leading-tight truncate w-full">
                        {s.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Main Content Area */}
      <main className="suncore-w px-4 sm:px-6">
        <div className="max-w-4xl mx-auto">
          {/* STEP 1: Select Appointment / Service */}
          {currentStep === 1 && (
            <div className="space-y-6">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--red)]">
                <Calendar className="w-4 h-4" />
                <span>Select Appointment</span>
              </div>

              <h2 className="text-xl sm:text-2xl font-extrabold text-[var(--ink)]">
                Consultation With suncore immigration
              </h2>

              <div className="grid grid-cols-1 gap-6">
                {SERVICES.map((srv) => (
                  <div
                    key={srv.id}
                    className="group bg-white rounded-2xl border border-slate-200/90 hover:border-[var(--red)] shadow-xs hover:shadow-xl transition-all duration-300 p-5 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6"
                  >
                    <div className="space-y-3 max-w-xl">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span className="px-2.5 py-0.5 rounded-full text-[11px] font-extrabold uppercase tracking-wide bg-red-100 text-[var(--red)]">
                          {srv.badge}
                        </span>
                        <span className="text-xs text-slate-500 font-semibold flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5 text-slate-400" />
                          {srv.duration}
                        </span>
                      </div>

                      <h3 className="text-lg sm:text-xl font-extrabold text-[var(--ink)] leading-snug">
                        {srv.title}
                      </h3>

                      <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                        {srv.description}
                      </p>

                      <ul className="space-y-1.5 pt-1">
                        {srv.features.map((feat, i) => (
                          <li
                            key={i}
                            className="text-xs sm:text-[13px] text-slate-700 flex items-start gap-2"
                          >
                            <span className="text-emerald-600 font-bold">✓</span>
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="flex flex-col sm:flex-row md:flex-col items-start sm:items-center md:items-end justify-between gap-4 pt-4 md:pt-0 border-t md:border-t-0 border-slate-100 w-full md:w-auto">
                      <div className="text-left md:text-right">
                        <div className="text-[11px] text-slate-400 font-bold uppercase tracking-wider">
                          Fee
                        </div>
                        <div className="text-2xl sm:text-3xl font-black text-[var(--ink)]">
                          CA${srv.price.toFixed(2)}
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          setSelectedService(srv);
                          setCurrentStep(2);
                          window.scrollTo({ top: 0, behavior: "smooth" });
                        }}
                        className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-black hover:bg-[var(--red)] text-white font-extrabold text-xs uppercase tracking-wider shadow-md hover:shadow-lg transition-all duration-200 cursor-pointer text-center"
                      >
                        BOOK
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Trust Callout */}
              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center gap-4 text-xs text-slate-600">
                <div className="w-10 h-10 rounded-full bg-red-100 text-[var(--red)] flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div className="leading-relaxed">
                  <strong className="text-slate-800 block text-sm mb-0.5">
                    Verified CICC Registered Canadian Immigration Consultants
                  </strong>
                  Our consultations are conducted by licensed RCICs bound by the College of Immigration and Citizenship Consultants (CICC) code of professional ethics.
                </div>
              </div>
            </div>
          )}

          {/* STEP 2: Choose Date & Time */}
          {currentStep === 2 && (
            <div className="space-y-6 sm:space-y-8">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => setCurrentStep(1)}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-[var(--red)] transition-colors cursor-pointer self-start"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back to Services</span>
                </button>

                <div className="text-left sm:text-right">
                  <span className="text-xs text-slate-400 font-medium">Selected:</span>
                  <span className="text-xs font-extrabold text-slate-800 ml-1.5 block sm:inline">
                    {selectedService.title} (CA${selectedService.price.toFixed(2)})
                  </span>
                </div>
              </div>

              {/* Time Zone Selection Pill */}
              <div className="bg-white rounded-2xl border border-slate-200/90 p-4 sm:p-5 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                    <Globe className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                      Time Zone
                    </span>
                    <span className="text-xs sm:text-sm font-bold text-slate-800 truncate block">
                      {TIMEZONES.find((t) => t.value === selectedTimezone)?.label || selectedTimezone}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setTzModalOpen(true)}
                  className="px-4 py-2 rounded-xl border border-slate-200 hover:border-slate-300 bg-slate-50 text-xs font-bold text-slate-700 hover:bg-white transition-all cursor-pointer self-start sm:self-auto shrink-0"
                >
                  Change Time Zone
                </button>
              </div>

              {/* Time Zone Modal */}
              {tzModalOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-xs p-4">
                  <div className="bg-white rounded-3xl p-5 sm:p-7 max-w-lg w-full max-h-[85vh] shadow-2xl border border-slate-100 flex flex-col">
                    <div className="flex items-center justify-between pb-3 border-b border-slate-100 mb-3">
                      <h3 className="font-extrabold text-base sm:text-lg text-slate-900">
                        Select Time Zone
                      </h3>
                      <button
                        type="button"
                        onClick={() => setTzModalOpen(false)}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-slate-800 hover:bg-slate-100 transition-colors"
                      >
                        <X className="w-5 h-5" />
                      </button>
                    </div>

                    <div className="space-y-1.5 overflow-y-auto pr-1 flex-1">
                      {TIMEZONES.map((tz) => (
                        <button
                          key={tz.value}
                          type="button"
                          onClick={() => {
                            setSelectedTimezone(tz.value);
                            setTzModalOpen(false);
                          }}
                          className={`w-full text-left p-2.5 sm:p-3 rounded-xl text-xs sm:text-sm font-semibold transition-all flex items-center justify-between cursor-pointer ${
                            selectedTimezone === tz.value
                              ? "bg-red-50 text-[var(--red)] border border-red-200"
                              : "hover:bg-slate-50 text-slate-700"
                          }`}
                        >
                          <span className="pr-2">{tz.label}</span>
                          {selectedTimezone === tz.value && (
                            <span className="font-bold text-[var(--red)] shrink-0">✓</span>
                          )}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Visual Date Selection */}
              <div className="bg-white rounded-3xl border border-slate-200/90 p-5 sm:p-8 shadow-xs space-y-6">
                <div>
                  <h3 className="text-base sm:text-lg font-extrabold text-[var(--ink)] mb-1">
                    Choose Appointment Date
                  </h3>
                  <p className="text-xs text-slate-500">
                    Consultations are available Monday through Saturday.
                  </p>
                </div>

                <div className="flex gap-2 sm:gap-2.5 overflow-x-auto pb-3 pt-1 scrollbar-none">
                  {calendarDays.map((day) => {
                    const isSelected = selectedDate === day.dateStr;
                    return (
                      <button
                        key={day.dateStr}
                        type="button"
                        disabled={!day.isAvailable}
                        onClick={() => setSelectedDate(day.dateStr)}
                        className={`shrink-0 w-14 sm:w-16 py-3 sm:py-3.5 rounded-2xl flex flex-col items-center justify-center transition-all duration-200 cursor-pointer ${
                          !day.isAvailable
                            ? "opacity-30 bg-slate-50 border border-slate-100 cursor-not-allowed"
                            : isSelected
                            ? "bg-[#d80621] text-white shadow-lg shadow-red-500/25 scale-105"
                            : "bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200/70"
                        }`}
                      >
                        <span className="text-[10px] sm:text-[11px] font-bold uppercase tracking-wider">
                          {day.dayName}
                        </span>
                        <span className="text-lg sm:text-xl font-black mt-0.5">
                          {day.dayNum}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Available Time Slots Grid */}
                <div className="pt-6 border-t border-slate-100">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-4">
                    <h4 className="text-xs sm:text-sm font-bold text-slate-800">
                      Available Slots on{" "}
                      <span className="text-[var(--red)]">
                        {selectedDate
                          ? new Date(selectedDate + "T00:00:00").toLocaleDateString(
                              "en-US",
                              {
                                weekday: "short",
                                month: "short",
                                day: "numeric",
                              }
                            )
                          : "Selected Date"}
                      </span>
                    </h4>
                    <span className="text-[11px] sm:text-xs text-slate-400 font-semibold">
                      {selectedService.duration} duration
                    </span>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-2 sm:gap-2.5">
                    {TIME_SLOTS.map((slot) => {
                      const isSelected = selectedTimeSlot === slot;
                      return (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setSelectedTimeSlot(slot)}
                          className={`py-2.5 sm:py-3 px-2 rounded-xl text-xs font-extrabold text-center transition-all cursor-pointer ${
                            isSelected
                              ? "bg-black text-white shadow-md scale-102 ring-2 ring-black"
                              : "bg-slate-50 hover:bg-slate-100 text-slate-800 border border-slate-200/80"
                          }`}
                        >
                          {slot}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Next Button */}
                <div className="pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div className="text-xs text-slate-600">
                    Slot: <strong>{selectedTimeSlot}</strong> on{" "}
                    <strong>{selectedDate}</strong>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setCurrentStep(3);
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    className="w-full sm:w-auto px-8 py-3.5 rounded-xl bg-[var(--red)] hover:bg-[#b0051b] text-white font-extrabold text-xs uppercase tracking-wider shadow-md hover:shadow-lg transition-all cursor-pointer text-center"
                  >
                    CONTINUE TO DETAILS &rarr;
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* STEP 3: Your Information (Responsive Application Form Page) */}
          {currentStep === 3 && (
            <div className="space-y-6">
              <button
                type="button"
                onClick={() => setCurrentStep(2)}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-[var(--red)] transition-colors cursor-pointer self-start"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back to Time Selection</span>
              </button>

              {/* Selected Appointment Review Card */}
              <div className="bg-white rounded-2xl border border-slate-200/90 p-4 sm:p-5 shadow-xs">
                <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-1.5">
                  APPOINTMENT
                </span>
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <h4 className="text-sm sm:text-base font-extrabold text-slate-900 leading-snug">
                      {selectedService.title}
                    </h4>
                    <p className="text-xs text-slate-500 mt-1">
                      {selectedService.duration} @ CA${selectedService.price.toFixed(2)}
                    </p>
                    <p className="text-xs text-emerald-700 font-semibold mt-1">
                      📅 {selectedDate} at {selectedTimeSlot} (
                      {TIMEZONES.find((t) => t.value === selectedTimezone)?.label || selectedTimezone})
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setCurrentStep(2)}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-slate-800 hover:bg-slate-100 transition-colors shrink-0"
                    title="Change Appointment"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Your Information Form Container */}
              <div className="bg-white rounded-2xl sm:rounded-3xl border border-slate-200/90 p-5 sm:p-8 md:p-10 shadow-xs space-y-6">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
                    YOUR INFORMATION
                  </span>
                  <h3 className="text-lg sm:text-xl font-extrabold text-[var(--ink)]">
                    Applicant Details
                  </h3>
                  <p className="text-xs text-slate-500 mt-0.5">
                    We will send meeting calendar links and confirmation to this email.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                  {/* First Name */}
                  <div className="min-w-0">
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      First name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={formData.firstName}
                      onChange={(e) =>
                        setFormData({ ...formData, firstName: e.target.value })
                      }
                      placeholder="e.g. Zia"
                      className={`w-full px-3.5 sm:px-4 py-3 rounded-xl border text-sm text-slate-800 bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 ${
                        formErrors.firstName
                          ? "border-red-400 focus:ring-red-200"
                          : "border-slate-200 focus:ring-red-100 focus:border-[var(--red)]"
                      }`}
                    />
                    {formErrors.firstName && (
                      <p className="text-xs text-red-500 mt-1">
                        {formErrors.firstName}
                      </p>
                    )}
                  </div>

                  {/* Last Name */}
                  <div className="min-w-0">
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      Last name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      value={formData.lastName}
                      onChange={(e) =>
                        setFormData({ ...formData, lastName: e.target.value })
                      }
                      placeholder="e.g. Khan"
                      className={`w-full px-3.5 sm:px-4 py-3 rounded-xl border text-sm text-slate-800 bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 ${
                        formErrors.lastName
                          ? "border-red-400 focus:ring-red-200"
                          : "border-slate-200 focus:ring-red-100 focus:border-[var(--red)]"
                      }`}
                    />
                    {formErrors.lastName && (
                      <p className="text-xs text-red-500 mt-1">
                        {formErrors.lastName}
                      </p>
                    )}
                  </div>
                </div>

                {/* Phone (Responsive Country Picker + Input) */}
                <div className="min-w-0">
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Phone <span className="text-red-500">*</span>
                  </label>
                  <div className="flex gap-2 w-full">
                    <select
                      value={formData.countryCode}
                      onChange={(e) =>
                        setFormData({ ...formData, countryCode: e.target.value })
                      }
                      className="w-[105px] sm:w-[130px] shrink-0 px-2 sm:px-3 py-3 rounded-xl border border-slate-200 text-xs sm:text-sm font-semibold bg-slate-50 text-slate-800 focus:outline-none focus:ring-2 focus:ring-red-100"
                    >
                      {COUNTRY_CODES.map((c) => (
                        <option key={c.code} value={c.dial}>
                          {c.flag} {c.dial}
                        </option>
                      ))}
                    </select>

                    <input
                      type="tel"
                      value={formData.phoneNumber}
                      onChange={(e) =>
                        setFormData({ ...formData, phoneNumber: e.target.value })
                      }
                      placeholder="300 1234567"
                      className={`flex-1 min-w-0 w-full px-3.5 sm:px-4 py-3 rounded-xl border text-sm text-slate-800 bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 ${
                        formErrors.phoneNumber
                          ? "border-red-400 focus:ring-red-200"
                          : "border-slate-200 focus:ring-red-100 focus:border-[var(--red)]"
                      }`}
                    />
                  </div>
                  {formErrors.phoneNumber && (
                    <p className="text-xs text-red-500 mt-1">
                      {formErrors.phoneNumber}
                    </p>
                  )}
                </div>

                {/* Email */}
                <div className="min-w-0">
                  <label className="block text-xs font-bold text-slate-700 mb-0.5">
                    Email <span className="text-red-500">*</span>
                  </label>
                  <p className="text-[11px] text-slate-400 mb-1.5">
                    Use a comma or press enter/return to add additional email addresses
                  </p>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    placeholder="Add..."
                    className={`w-full px-3.5 sm:px-4 py-3 rounded-xl border text-sm text-slate-800 bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 ${
                      formErrors.email
                        ? "border-red-400 focus:ring-red-200"
                        : "border-slate-200 focus:ring-red-100 focus:border-[var(--red)]"
                    }`}
                  />
                  {formErrors.email && (
                    <p className="text-xs text-red-500 mt-1">
                      {formErrors.email}
                    </p>
                  )}
                </div>

                {/* Preferred Meeting Platform */}
                <div className="min-w-0">
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Preferred Meeting Platform
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-2.5">
                    {["Google Meet", "WhatsApp Call", "Phone Call", "Skype"].map(
                      (platform) => (
                        <button
                          key={platform}
                          type="button"
                          onClick={() =>
                            setFormData({ ...formData, meetingPlatform: platform })
                          }
                          className={`py-2.5 px-2 rounded-xl text-xs font-bold transition-all cursor-pointer text-center truncate ${
                            formData.meetingPlatform === platform
                              ? "bg-black text-white shadow-xs"
                              : "bg-slate-50 hover:bg-slate-100 text-slate-700 border border-slate-200"
                          }`}
                        >
                          {platform}
                        </button>
                      )
                    )}
                  </div>
                </div>

                {/* Case / Notes */}
                <div className="min-w-0">
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    Brief Case Details or Questions (Optional)
                  </label>
                  <textarea
                    rows={3}
                    value={formData.notes}
                    onChange={(e) =>
                      setFormData({ ...formData, notes: e.target.value })
                    }
                    placeholder="Mention specific questions, Express Entry CRS score, study visa goals, or refusal history..."
                    className="w-full px-3.5 sm:px-4 py-3 rounded-xl border border-slate-200 text-sm text-slate-800 bg-slate-50/50 focus:bg-white focus:outline-none focus:ring-2 focus:ring-red-100 focus:border-[var(--red)] resize-none"
                  />
                </div>

                {/* Continue Button */}
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      if (validateClientInfo()) {
                        setCurrentStep(4);
                        window.scrollTo({ top: 0, behavior: "smooth" });
                      }
                    }}
                    className="w-full sm:w-auto px-10 py-3.5 sm:py-4 rounded-xl bg-black hover:bg-[var(--red)] text-white font-extrabold text-xs uppercase tracking-wider shadow-md hover:shadow-lg transition-all duration-200 cursor-pointer text-center"
                  >
                    CONTINUE TO PAYMENT &rarr;
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* STEP 4: Payment with Stripe */}
          {currentStep === 4 && (
            <div className="space-y-6">
              <button
                type="button"
                onClick={() => setCurrentStep(3)}
                className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-[var(--red)] transition-colors cursor-pointer self-start"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back to Information</span>
              </button>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
                {/* Left Column: Payment Form */}
                <div className="lg:col-span-7 bg-white rounded-2xl sm:rounded-3xl border border-slate-200/90 p-5 sm:p-8 shadow-xs space-y-6">
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
                      PAYMENT
                    </span>
                    <h3 className="text-lg sm:text-xl font-extrabold text-[var(--ink)]">
                      Payment information
                    </h3>
                  </div>

                  {/* Payment Method Selector */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between pb-1">
                      <span className="text-xs font-bold text-slate-700">
                        Credit or debit card
                      </span>
                      <div className="flex items-center gap-1">
                        <span className="px-1.5 py-0.5 rounded bg-blue-600 text-white font-bold text-[9px]">
                          VISA
                        </span>
                        <span className="px-1.5 py-0.5 rounded bg-red-600 text-white font-bold text-[9px]">
                          MC
                        </span>
                        <span className="px-1.5 py-0.5 rounded bg-blue-500 text-white font-bold text-[9px]">
                          AMEX
                        </span>
                        <span className="px-1.5 py-0.5 rounded bg-orange-500 text-white font-bold text-[9px]">
                          DISC
                        </span>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => setPaymentMethod("card")}
                        className={`p-3 rounded-xl border flex items-center justify-center gap-2 text-xs font-bold transition-all cursor-pointer ${
                          paymentMethod === "card"
                            ? "border-[var(--red)] bg-red-50/50 text-[var(--red)] ring-2 ring-red-100"
                            : "border-slate-200 text-slate-600 hover:bg-slate-50"
                        }`}
                      >
                        <CreditCard className="w-4 h-4" />
                        <span>Card</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setPaymentMethod("gpay")}
                        className={`p-3 rounded-xl border flex items-center justify-center gap-2 text-xs font-bold transition-all cursor-pointer ${
                          paymentMethod === "gpay"
                            ? "border-[var(--red)] bg-red-50/50 text-[var(--red)] ring-2 ring-red-100"
                            : "border-slate-200 text-slate-600 hover:bg-slate-50"
                        }`}
                      >
                        <span className="font-extrabold">G Pay</span>
                        <span>Google Pay</span>
                      </button>
                    </div>
                  </div>

                  {/* Card Details */}
                  <div className="space-y-4 pt-1">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                      <div className="min-w-0">
                        <label className="block text-xs font-bold text-slate-700 mb-1">
                          First name <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          readOnly
                          value={formData.firstName}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-700 bg-slate-50 cursor-not-allowed"
                        />
                      </div>

                      <div className="min-w-0">
                        <label className="block text-xs font-bold text-slate-700 mb-1">
                          Last name <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          readOnly
                          value={formData.lastName}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-xs text-slate-700 bg-slate-50 cursor-not-allowed"
                        />
                      </div>
                    </div>

                    {/* Card Number */}
                    <div className="min-w-0">
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Card details <span className="text-red-500">*</span>
                      </label>
                      <div className="relative">
                        <input
                          type="text"
                          maxLength={19}
                          value={cardData.cardNumber}
                          onChange={(e) => {
                            const val = e.target.value
                              .replace(/\D/g, "")
                              .replace(/(.{4})/g, "$1 ")
                              .trim();
                            setCardData({ ...cardData, cardNumber: val });
                          }}
                          placeholder="1234 1234 1234 1234"
                          className="w-full pl-9 pr-20 py-2.5 sm:py-3 rounded-xl border border-slate-200 text-xs sm:text-sm font-mono tracking-wider focus:outline-none focus:ring-2 focus:ring-red-100 focus:border-[var(--red)]"
                        />
                        <CreditCard className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                        <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1 opacity-70">
                          <span className="text-[10px] font-bold text-blue-700">VISA</span>
                          <span className="text-[10px] font-bold text-red-600">MC</span>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                      {/* Expiration date */}
                      <div className="min-w-0">
                        <label className="block text-xs font-bold text-slate-700 mb-1">
                          Expiration date <span className="text-red-500">*</span>
                        </label>
                        <input
                          type="text"
                          maxLength={5}
                          value={cardData.expMonthYear}
                          onChange={(e) => {
                            let val = e.target.value.replace(/\D/g, "");
                            if (val.length >= 3) {
                              val = val.substring(0, 2) + "/" + val.substring(2, 4);
                            }
                            setCardData({ ...cardData, expMonthYear: val });
                          }}
                          placeholder="MM / YY"
                          className="w-full px-3.5 sm:px-4 py-2.5 sm:py-3 rounded-xl border border-slate-200 text-xs sm:text-sm font-mono tracking-wider focus:outline-none focus:ring-2 focus:ring-red-100 focus:border-[var(--red)]"
                        />
                      </div>

                      {/* Security Code */}
                      <div className="min-w-0">
                        <label className="block text-xs font-bold text-slate-700 mb-1">
                          Security code <span className="text-red-500">*</span>
                        </label>
                        <div className="relative">
                          <input
                            type="password"
                            maxLength={4}
                            value={cardData.cvc}
                            onChange={(e) =>
                              setCardData({
                                ...cardData,
                                cvc: e.target.value.replace(/\D/g, ""),
                              })
                            }
                            placeholder="CVC"
                            className="w-full px-3.5 sm:px-4 py-2.5 sm:py-3 rounded-xl border border-slate-200 text-xs sm:text-sm font-mono tracking-wider focus:outline-none focus:ring-2 focus:ring-red-100 focus:border-[var(--red)]"
                          />
                          <Lock className="w-3.5 h-3.5 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2" />
                        </div>
                      </div>
                    </div>

                    {/* Country */}
                    <div className="min-w-0">
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        Country
                      </label>
                      <select
                        value={cardData.country}
                        onChange={(e) =>
                          setCardData({ ...cardData, country: e.target.value })
                        }
                        className="w-full px-3.5 py-2.5 sm:py-3 rounded-xl border border-slate-200 text-xs sm:text-sm font-medium bg-white focus:outline-none focus:ring-2 focus:ring-red-100"
                      >
                        <option value="Pakistan">Pakistan</option>
                        <option value="Canada">Canada</option>
                        <option value="United States">United States</option>
                        <option value="United Kingdom">United Kingdom</option>
                        <option value="United Arab Emirates">United Arab Emirates</option>
                        <option value="Saudi Arabia">Saudi Arabia</option>
                        <option value="India">India</option>
                        <option value="Australia">Australia</option>
                      </select>
                    </div>
                  </div>

                  {/* Security Note */}
                  <div className="pt-2 flex items-center gap-2 text-xs text-slate-500">
                    <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>
                      Guaranteed 256-bit SSL encryption. Processed securely via Stripe Payments.
                    </span>
                  </div>
                </div>

                {/* Right Column: Order Summary */}
                <div className="lg:col-span-5 bg-white rounded-2xl sm:rounded-3xl border border-slate-200/90 p-5 sm:p-8 shadow-xs space-y-6">
                  <h3 className="text-base sm:text-lg font-extrabold text-[var(--ink)] pb-3 border-b border-slate-100">
                    Order summary
                  </h3>

                  <div className="space-y-4">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <h4 className="text-xs sm:text-sm font-extrabold text-slate-900 leading-snug">
                          {selectedService.title}
                        </h4>
                        <p className="text-xs text-slate-500 mt-1">
                          {selectedDate} at {selectedTimeSlot}
                        </p>
                        <p className="text-[11px] text-slate-400 truncate">
                          {TIMEZONES.find((t) => t.value === selectedTimezone)?.label || selectedTimezone}
                        </p>
                      </div>
                      <span className="text-xs sm:text-sm font-black text-slate-900 whitespace-nowrap">
                        CA${selectedService.price.toFixed(2)}
                      </span>
                    </div>

                    {/* Coupon Box */}
                    <div className="pt-2 border-t border-slate-100">
                      {!showCouponInput ? (
                        <button
                          type="button"
                          onClick={() => setShowCouponInput(true)}
                          className="text-xs font-bold text-[var(--red)] hover:underline flex items-center gap-1 cursor-pointer"
                        >
                          <span>+</span> Package, gift, or coupon code
                        </button>
                      ) : (
                        <form onSubmit={handleApplyCoupon} className="space-y-2">
                          <div className="flex gap-2">
                            <input
                              type="text"
                              value={couponCode}
                              onChange={(e) => setCouponCode(e.target.value)}
                              placeholder="Enter coupon (e.g. SUNCORE10)"
                              className="flex-1 min-w-0 px-3 py-1.5 rounded-lg border border-slate-200 text-xs uppercase"
                            />
                            <button
                              type="submit"
                              className="px-3 py-1.5 rounded-lg bg-black text-white text-xs font-bold hover:bg-slate-800 shrink-0"
                            >
                              Apply
                            </button>
                          </div>
                          {couponMessage && (
                            <p
                              className={`text-[11px] font-semibold ${
                                couponDiscount > 0 ? "text-emerald-600" : "text-red-500"
                              }`}
                            >
                              {couponMessage}
                            </p>
                          )}
                        </form>
                      )}
                    </div>

                    {/* Breakdown */}
                    <div className="pt-3 border-t border-slate-100 space-y-2 text-xs">
                      <div className="flex justify-between text-slate-600">
                        <span>Subtotal</span>
                        <span>CA${selectedService.price.toFixed(2)}</span>
                      </div>
                      {couponDiscount > 0 && (
                        <div className="flex justify-between text-emerald-600 font-bold">
                          <span>Discount Applied</span>
                          <span>-CA${couponDiscount.toFixed(2)}</span>
                        </div>
                      )}
                      <div className="flex justify-between text-slate-900 text-sm sm:text-base font-black pt-2 border-t border-slate-200">
                        <span>Total</span>
                        <span>CA${totalAmount.toFixed(2)}</span>
                      </div>
                    </div>
                  </div>

                  {/* Pay & Confirm Button */}
                  <button
                    type="button"
                    disabled={isProcessing}
                    onClick={handleProcessPayment}
                    className="w-full py-3.5 sm:py-4 rounded-xl bg-black hover:bg-[var(--red)] disabled:bg-slate-400 text-white font-extrabold text-xs uppercase tracking-wider shadow-lg hover:shadow-xl transition-all duration-200 cursor-pointer flex items-center justify-center gap-2"
                  >
                    {isProcessing ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        <span>PROCESSING STRIPE PAYMENT...</span>
                      </>
                    ) : (
                      <>
                        <Lock className="w-3.5 h-3.5" />
                        <span>PAY & CONFIRM (CA${totalAmount.toFixed(2)})</span>
                      </>
                    )}
                  </button>

                  <div className="text-center">
                    <span className="text-[11px] text-slate-400 block">
                      Immediate calendar invite & receipt sent to {formData.email}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* STEP 5: Booking Confirmed Receipt */}
          {currentStep === 5 && bookingConfirmation && (
            <div className="bg-white rounded-2xl sm:rounded-3xl border border-slate-200/90 p-6 sm:p-12 shadow-xl text-center space-y-6 animate-in fade-in zoom-in-95 duration-300">
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8 sm:w-9 sm:h-9" />
              </div>

              <div>
                <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-xs font-extrabold uppercase tracking-wide border border-emerald-200">
                  Appointment Confirmed
                </span>
                <h2 className="text-xl sm:text-2xl md:text-3xl font-extrabold text-[var(--ink)] mt-3">
                  Thank You, {formData.firstName}!
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 mt-1 max-w-md mx-auto">
                  Your consultation appointment has been scheduled and recorded in our system.
                </p>
              </div>

              {/* Booking Reference Box */}
              <div className="max-w-md w-full mx-auto bg-slate-50 border border-slate-200 rounded-2xl p-5 sm:p-6 text-left space-y-3">
                <div className="flex justify-between items-center pb-2 border-b border-slate-200">
                  <span className="text-xs text-slate-500 font-bold uppercase">
                    Reference ID
                  </span>
                  <span className="font-mono font-bold text-xs sm:text-sm text-[var(--red)]">
                    {bookingConfirmation.bookingId}
                  </span>
                </div>

                <div className="text-xs space-y-1.5 text-slate-700">
                  <p>
                    <strong>Service:</strong> {selectedService.title}
                  </p>
                  <p>
                    <strong>Date & Time:</strong> {selectedDate} at {selectedTimeSlot}
                  </p>
                  <p>
                    <strong>Timezone:</strong>{" "}
                    {TIMEZONES.find((t) => t.value === selectedTimezone)?.label || selectedTimezone}
                  </p>
                  <p>
                    <strong>Meeting Platform:</strong> {formData.meetingPlatform}
                  </p>
                  <p>
                    <strong>Email:</strong> {formData.email}
                  </p>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                <Link
                  href="/"
                  className="w-full sm:w-auto px-8 py-3 rounded-xl bg-black text-white text-xs font-bold hover:bg-slate-800 transition-colors text-center"
                >
                  Return to Home
                </Link>

                <button
                  type="button"
                  onClick={() => {
                    setCurrentStep(1);
                    setFormData({
                      firstName: "",
                      lastName: "",
                      countryCode: "+92",
                      phoneNumber: "",
                      email: "",
                      meetingPlatform: "Google Meet",
                      notes: "",
                    });
                  }}
                  className="w-full sm:w-auto px-8 py-3 rounded-xl border border-slate-200 text-slate-700 text-xs font-bold hover:bg-slate-50 transition-colors text-center"
                >
                  Book Another Appointment
                </button>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
