"use client";

import { useState, useMemo, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import * as Dialog from "@radix-ui/react-dialog";
import * as VisuallyHidden from "@radix-ui/react-visually-hidden";
import {
  X,
  Calendar,
  User,
  Phone,
  Sparkles,
  CheckCircle2,
  ChevronDown,
  Wallet,
  QrCode,
  IndianRupee,
  ExternalLink,
  Smartphone,
  Clock,
  Receipt,
  Copy,
  Check,
} from "lucide-react";
import { trackFormSubmit, trackButtonClick } from "@/lib/analytics";
import { BOOKABLE_SERVICES } from "@/data/services";
import { generateQrMatrix } from "@/lib/qrcode";
import BookingCalendar, { getSalonClock, SALON_TIME_SLOTS } from "./BookingCalendar";

const UPI_ID = "altafpatel925-1@okicici";
const UPI_DEEP_LINK =
  "upi://pay?pa=altafpatel925-1@okicici&pn=Altaf%20Patel&cu=INR&am=500&tn=Nexa%20Salon%20Advance";

const PHONE_REGEX = /^(?:\+?91[\s-]?)?[6-9]\d{9}$/;

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedService?: string;
}

export default function BookingModal({
  isOpen,
  onClose,
  preselectedService = "",
}: BookingModalProps) {
  const [step, setStep] = useState<"form" | "upi_payment" | "success">("form");
  const [formState, setFormState] = useState({
    name: "",
    phone: "",
    service: "",
    date: "",
    time: "",
    paymentMethod: "", // "upi" | "pay_at_salon"
    utrRef: "",
    offHoursBooking: false,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [copiedUpi, setCopiedUpi] = useState(false);

  // Derive pre-selected service cleanly without calling setState in useEffect
  const matchedPreselect = useMemo(() => {
    if (!preselectedService) return "";
    return (
      BOOKABLE_SERVICES.find(
        (s) => s.value === preselectedService || s.category === preselectedService
      )?.value ?? ""
    );
  }, [preselectedService]);

  const effectiveService = formState.service || matchedPreselect;

  const selectedServiceInfo = useMemo(
    () => BOOKABLE_SERVICES.find((s) => s.value === effectiveService),
    [effectiveService]
  );

  // Offline / client-rendered standard UPI QR matrix
  const qrMatrix = useMemo(() => generateQrMatrix(UPI_DEEP_LINK), []);

  const handleDateSelect = useCallback((date: string) => {
    setFormState((prev) => ({ ...prev, date }));
    setErrors((prev) => {
      if (!prev.date) return prev;
      const next = { ...prev };
      delete next.date;
      return next;
    });
  }, []);

  const handleTimeSelect = useCallback((time: string) => {
    setFormState((prev) => ({ ...prev, time }));
    setErrors((prev) => {
      if (!prev.time) return prev;
      const next = { ...prev };
      delete next.time;
      return next;
    });
  }, []);

  const handleOffHoursChange = useCallback((offHoursBooking: boolean) => {
    setFormState((prev) =>
      prev.offHoursBooking === offHoursBooking ? prev : { ...prev, offHoursBooking }
    );
  }, []);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    if (!formState.name.trim() || formState.name.trim().length < 2) {
      newErrors.name = "Please enter your full name.";
    }
    const normalizedPhone = formState.phone.replace(/[\s()-]/g, "");
    if (!PHONE_REGEX.test(normalizedPhone)) {
      newErrors.phone = "Enter a valid 10-digit Indian mobile number.";
    }
    if (!effectiveService) {
      newErrors.service = "Please select a service.";
    }
    const clock = getSalonClock();
    if (!formState.date || formState.date < clock.todayIso) {
      newErrors.date = "Please choose today or an upcoming day.";
    }
    if (!formState.time) {
      newErrors.time = "Please choose a preferred time slot.";
    } else if (formState.date === clock.todayIso) {
      const matchedSlot = SALON_TIME_SLOTS.find((s) => s.label === formState.time);
      const nowMins = clock.hour * 60 + clock.minute;
      if (matchedSlot && matchedSlot.hour24 * 60 + matchedSlot.minute <= nowMins + 30) {
        newErrors.time = "That slot has already passed today. Pick a later time.";
      }
    }
    if (!formState.paymentMethod) {
      newErrors.paymentMethod = "Please choose a payment preference.";
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInitialSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 400));
    setIsSubmitting(false);

    trackFormSubmit(`Booking: ${effectiveService}`, true);

    if (formState.paymentMethod === "upi") {
      setStep("upi_payment");
    } else {
      setStep("success");
    }
  };

  const handleUpiConfirmation = async () => {
    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 600));
    setIsSubmitting(false);
    setStep("success");
  };

  const resetModalState = useCallback(() => {
    setStep("form");
    setErrors({});
    setCopiedUpi(false);
    setFormState({
      name: "",
      phone: "",
      service: "",
      date: "",
      time: "",
      paymentMethod: "",
      utrRef: "",
      offHoursBooking: false,
    });
  }, []);

  const handleClose = () => {
    onClose();
  };

  const whatsappConfirmUrl = useMemo(() => {
    const cleanName = formState.name.trim();
    const cleanPhone = formState.phone.trim();
    const cleanUtr = formState.utrRef.trim();
    const lines = [
      "Hello Nexa Beauty Salon! I'd like to confirm my appointment:",
      `• Name: ${cleanName}`,
      `• Mobile: ${cleanPhone}`,
      `• Service: ${effectiveService}${selectedServiceInfo ? ` (${selectedServiceInfo.price})` : ""}`,
      `• Date: ${formState.date}`,
      `• Time: ${formState.time}`,
      `• Payment: ${
        formState.paymentMethod === "upi"
          ? `₹500 UPI Advance${cleanUtr ? ` (Ref: ${cleanUtr})` : " (Pending Verification)"}`
          : "Pay at Salon"
      }`,
      formState.offHoursBooking ? "• Note: After-Hours Concierge Priority (9 AM Confirm)" : "",
    ]
      .filter(Boolean)
      .join("\n");

    return `https://wa.me/918980985506?text=${encodeURIComponent(lines)}`;
  }, [formState, effectiveService, selectedServiceInfo]);

  return (
    <Dialog.Root open={isOpen} onOpenChange={(open) => !open && handleClose()}>
      <AnimatePresence onExitComplete={resetModalState}>
        {isOpen && (
          <Dialog.Portal forceMount>
            {/* Overlay */}
            <Dialog.Overlay asChild forceMount>
              <motion.div
                className="fixed inset-0 z-[65] bg-black/50 backdrop-blur-sm"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25 }}
              />
            </Dialog.Overlay>

            {/* Content */}
            <Dialog.Content asChild forceMount>
              <motion.div
                id="booking-modal"
                className="fixed inset-0 z-[75] flex items-center justify-center p-3 sm:p-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <motion.div
                  className="w-full max-w-xl max-h-[94vh] overflow-y-auto rounded-3xl relative flex flex-col"
                  style={{
                    background: "var(--color-warm-white)",
                    border: "1px solid var(--color-glass-border)",
                    boxShadow: "0 24px 80px rgba(0, 0, 0, 0.22)",
                  }}
                  initial={{ scale: 0.94, y: 30 }}
                  animate={{ scale: 1, y: 0 }}
                  exit={{ scale: 0.94, y: 30 }}
                  transition={{ type: "spring", stiffness: 300, damping: 26, mass: 0.8 }}
                  onClick={(e) => e.stopPropagation()}
                >
                  {/* Close Button */}
                  <Dialog.Close asChild>
                    <button
                      className="absolute top-4 right-4 p-2 rounded-xl z-10 transition-transform duration-200 hover:scale-110 active:scale-95"
                      style={{
                        background: "var(--color-cream)",
                        color: "var(--color-deep-slate)",
                        border: "1px solid var(--color-glass-border)",
                        cursor: "pointer",
                      }}
                      aria-label="Close booking modal"
                      type="button"
                    >
                      <X size={18} />
                    </button>
                  </Dialog.Close>

                  {/* Header Area */}
                  <div
                    className="p-5 sm:p-7 border-b"
                    style={{
                      borderColor: "var(--color-glass-border)",
                      background: "var(--color-cream)",
                    }}
                  >
                    <VisuallyHidden.Root>
                      <Dialog.Title>
                        {step === "success"
                          ? "Booking Summary Ready"
                          : step === "upi_payment"
                          ? "Complete Advance Payment"
                          : "Book an Appointment"}
                      </Dialog.Title>
                      <Dialog.Description>
                        Choose your service, preferred slot, and payment method at Nexa Beauty Salon.
                      </Dialog.Description>
                    </VisuallyHidden.Root>

                    <div className="flex items-center gap-4 pr-8">
                      <div
                        className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
                        style={{ background: "var(--color-rose-gold)", color: "white" }}
                      >
                        {step === "success" ? (
                          <CheckCircle2 size={24} />
                        ) : step === "upi_payment" ? (
                          <QrCode size={24} />
                        ) : (
                          <Calendar size={24} />
                        )}
                      </div>
                      <div>
                        <h2
                          className="text-xl sm:text-2xl font-bold"
                          style={{
                            fontFamily: "var(--font-display)",
                            color: "var(--color-deep-slate)",
                          }}
                        >
                          {step === "success"
                            ? "Reservation Ready"
                            : step === "upi_payment"
                            ? "Complete Advance Payment"
                            : "Reserve Your Glow"}
                        </h2>
                        <p className="text-sm mt-0.5" style={{ color: "var(--color-deep-slate-light)" }}>
                          {step === "success"
                            ? "Tap below to send your booking card to our salon desk."
                            : step === "upi_payment"
                            ? "Scan the QR code or tap Pay via UPI app for ₹500 advance."
                            : "Select your service, slot, and preferred payment option."}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Step 1: Form Area */}
                  {step === "form" && (
                    <form onSubmit={handleInitialSubmit} className="p-5 sm:p-7 space-y-5" noValidate>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {/* Name */}
                        <div>
                          <label
                            htmlFor="booking-name"
                            className="block text-xs font-semibold mb-1.5 uppercase tracking-wider"
                            style={{ color: "var(--color-deep-slate-light)" }}
                          >
                            <User size={12} className="inline mr-1" />
                            Full Name
                          </label>
                          <input
                            id="booking-name"
                            type="text"
                            placeholder="e.g., Priya Sharma"
                            className="input-luxury"
                            aria-invalid={Boolean(errors.name)}
                            value={formState.name}
                            onChange={(e) => {
                              const value = e.target.value;
                              setFormState((prev) => ({ ...prev, name: value }));
                              if (errors.name) {
                                setErrors((prev) => {
                                  const next = { ...prev };
                                  delete next.name;
                                  return next;
                                });
                              }
                            }}
                            style={{
                              borderColor: errors.name ? "#EF4444" : "var(--color-glass-border)",
                            }}
                          />
                          {errors.name && (
                            <p className="text-xs mt-1 text-red-600">{errors.name}</p>
                          )}
                        </div>

                        {/* Phone */}
                        <div>
                          <label
                            htmlFor="booking-phone"
                            className="block text-xs font-semibold mb-1.5 uppercase tracking-wider"
                            style={{ color: "var(--color-deep-slate-light)" }}
                          >
                            <Phone size={12} className="inline mr-1" />
                            Mobile Number
                          </label>
                          <input
                            id="booking-phone"
                            type="tel"
                            inputMode="tel"
                            placeholder="+91 98765 43210"
                            className="input-luxury"
                            aria-invalid={Boolean(errors.phone)}
                            value={formState.phone}
                            onChange={(e) => {
                              const value = e.target.value;
                              setFormState((prev) => ({ ...prev, phone: value }));
                              if (errors.phone) {
                                setErrors((prev) => {
                                  const next = { ...prev };
                                  delete next.phone;
                                  return next;
                                });
                              }
                            }}
                            style={{
                              borderColor: errors.phone ? "#EF4444" : "var(--color-glass-border)",
                            }}
                          />
                          {errors.phone && (
                            <p className="text-xs mt-1 text-red-600">{errors.phone}</p>
                          )}
                        </div>
                      </div>

                      {/* Service Dropdown */}
                      <div>
                        <label
                          htmlFor="booking-service"
                          className="block text-xs font-semibold mb-1.5 uppercase tracking-wider"
                          style={{ color: "var(--color-deep-slate-light)" }}
                        >
                          <Sparkles size={12} className="inline mr-1" />
                          Desired Service
                        </label>
                        <div className="relative">
                          <select
                            id="booking-service"
                            className="input-luxury appearance-none cursor-pointer pr-10"
                            aria-invalid={Boolean(errors.service)}
                            value={effectiveService}
                            onChange={(e) => {
                              const value = e.target.value;
                              setFormState((prev) => ({ ...prev, service: value }));
                              if (errors.service) {
                                setErrors((prev) => {
                                  const next = { ...prev };
                                  delete next.service;
                                  return next;
                                });
                              }
                            }}
                            style={{
                              borderColor: errors.service
                                ? "#EF4444"
                                : "var(--color-glass-border)",
                              color: effectiveService ? "var(--color-deep-slate)" : "#6B7280",
                            }}
                          >
                            <option value="" disabled>
                              Choose a service...
                            </option>
                            {BOOKABLE_SERVICES.map((opt) => (
                              <option key={opt.value} value={opt.value}>
                                {opt.value} ({opt.price})
                              </option>
                            ))}
                          </select>
                          <ChevronDown
                            size={16}
                            className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none"
                            style={{ color: "var(--color-deep-slate-light)" }}
                          />
                        </div>

                        {selectedServiceInfo && (
                          <div
                            className="mt-2 flex flex-wrap items-center gap-3 text-xs px-3 py-2 rounded-xl"
                            style={{
                              background: "rgba(183, 110, 121, 0.08)",
                              color: "var(--color-deep-slate)",
                            }}
                          >
                            <span className="inline-flex items-center gap-1 font-semibold">
                              <Clock size={12} style={{ color: "var(--color-rose-gold)" }} />
                              {selectedServiceInfo.duration}
                            </span>
                            <span className="opacity-40">•</span>
                            <span
                              className="font-bold"
                              style={{ color: "var(--color-rose-gold-dark)" }}
                            >
                              {selectedServiceInfo.price}
                            </span>
                          </div>
                        )}
                        {errors.service && (
                          <p className="text-xs mt-1 text-red-600">{errors.service}</p>
                        )}
                      </div>

                      {/* Interactive Dark-Mode 7-Day Rolling Booking Calendar */}
                      <BookingCalendar
                        selectedDate={formState.date}
                        selectedTime={formState.time}
                        onDateSelect={handleDateSelect}
                        onTimeSelect={handleTimeSelect}
                        onOffHoursChange={handleOffHoursChange}
                        hasDateError={Boolean(errors.date)}
                        hasTimeError={Boolean(errors.time)}
                      />

                      {/* Payment Method */}
                      <div>
                        <span
                          className="block text-xs font-semibold mb-2 uppercase tracking-wider"
                          style={{ color: "var(--color-deep-slate-light)" }}
                        >
                          <Wallet size={12} className="inline mr-1" />
                          Payment Preference
                        </span>
                        <div className="grid grid-cols-2 gap-3">
                          <button
                            type="button"
                            onClick={() => {
                              setFormState((prev) => ({ ...prev, paymentMethod: "upi" }));
                              setErrors((prev) => {
                                const next = { ...prev };
                                delete next.paymentMethod;
                                return next;
                              });
                            }}
                            className="input-luxury flex flex-col items-center justify-center py-3.5 text-center cursor-pointer transition-all active:scale-[0.98]"
                            style={{
                              borderColor:
                                formState.paymentMethod === "upi"
                                  ? "var(--color-rose-gold)"
                                  : errors.paymentMethod
                                  ? "#EF4444"
                                  : "var(--color-glass-border)",
                              background:
                                formState.paymentMethod === "upi"
                                  ? "rgba(183, 110, 121, 0.08)"
                                  : "white",
                            }}
                          >
                            <QrCode
                              size={20}
                              className="mb-1.5"
                              style={{
                                color:
                                  formState.paymentMethod === "upi"
                                    ? "var(--color-rose-gold)"
                                    : "var(--color-deep-slate-light)",
                              }}
                            />
                            <span
                              className="text-sm font-semibold"
                              style={{ color: "var(--color-deep-slate)" }}
                            >
                              Pay via UPI
                            </span>
                            <span
                              className="text-[11px]"
                              style={{ color: "var(--color-deep-slate-light)" }}
                            >
                              ₹500 Advance
                            </span>
                          </button>

                          <button
                            type="button"
                            onClick={() => {
                              setFormState((prev) => ({ ...prev, paymentMethod: "pay_at_salon" }));
                              setErrors((prev) => {
                                const next = { ...prev };
                                delete next.paymentMethod;
                                return next;
                              });
                            }}
                            className="input-luxury flex flex-col items-center justify-center py-3.5 text-center cursor-pointer transition-all active:scale-[0.98]"
                            style={{
                              borderColor:
                                formState.paymentMethod === "pay_at_salon"
                                  ? "var(--color-rose-gold)"
                                  : errors.paymentMethod
                                  ? "#EF4444"
                                  : "var(--color-glass-border)",
                              background:
                                formState.paymentMethod === "pay_at_salon"
                                  ? "rgba(183, 110, 121, 0.08)"
                                  : "white",
                            }}
                          >
                            <IndianRupee
                              size={20}
                              className="mb-1.5"
                              style={{
                                color:
                                  formState.paymentMethod === "pay_at_salon"
                                    ? "var(--color-rose-gold)"
                                    : "var(--color-deep-slate-light)",
                              }}
                            />
                            <span
                              className="text-sm font-semibold"
                              style={{ color: "var(--color-deep-slate)" }}
                            >
                              Pay at Salon
                            </span>
                            <span
                              className="text-[11px]"
                              style={{ color: "var(--color-deep-slate-light)" }}
                            >
                              Full Amount Later
                            </span>
                          </button>
                        </div>
                        {errors.paymentMethod && (
                          <p className="text-xs mt-1.5 text-red-600 text-center">
                            {errors.paymentMethod}
                          </p>
                        )}
                      </div>

                      <div className="pt-1">
                        <button
                          type="submit"
                          className="btn-primary w-full py-4 text-sm tracking-wide"
                          disabled={isSubmitting}
                        >
                          {isSubmitting
                            ? "Preparing Reservation..."
                            : formState.paymentMethod === "upi"
                            ? "Proceed to UPI Advance"
                            : "Review & Confirm Booking"}
                        </button>
                      </div>
                    </form>
                  )}

                  {/* Step 2: Offline-Generated SVG UPI Payment Step */}
                  {step === "upi_payment" && (
                    <motion.div
                      className="p-6 sm:p-8 flex flex-col items-center justify-center text-center"
                      initial={{ opacity: 0, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                    >
                      <div className="mb-4 p-4 rounded-3xl bg-white shadow-sm border border-gray-200 relative">
                        <svg
                          width={192}
                          height={192}
                          viewBox={`0 0 ${qrMatrix.length + 4} ${qrMatrix.length + 4}`}
                          role="img"
                          aria-label="UPI Payment QR Code for ₹500 to Altaf Patel"
                          className="block rounded-lg"
                        >
                          <rect
                            width={qrMatrix.length + 4}
                            height={qrMatrix.length + 4}
                            fill="#FFFFFF"
                          />
                          {qrMatrix.map((row, rIdx) =>
                            row.map((filled, cIdx) =>
                              filled ? (
                                <rect
                                  key={`${rIdx}-${cIdx}`}
                                  x={cIdx + 2}
                                  y={rIdx + 2}
                                  width={1}
                                  height={1}
                                  fill="#1A1A1A"
                                />
                              ) : null
                            )
                          )}
                        </svg>
                      </div>

                      <button
                        type="button"
                        onClick={async () => {
                          try {
                            await navigator.clipboard.writeText(UPI_ID);
                            setCopiedUpi(true);
                            setTimeout(() => setCopiedUpi(false), 2000);
                          } catch {
                            // Ignore clipboard permissions failures
                          }
                        }}
                        className="mb-3 inline-flex items-center gap-1.5 text-xs font-semibold px-3.5 py-1.5 rounded-full cursor-pointer transition-colors hover:opacity-90"
                        style={{
                          background: "rgba(183, 110, 121, 0.12)",
                          color: "var(--color-rose-gold-dark)",
                        }}
                        title="Click to copy UPI ID"
                      >
                        <span>UPI ID: {UPI_ID}</span>
                        {copiedUpi ? (
                          <Check size={12} className="text-emerald-600" />
                        ) : (
                          <Copy size={12} />
                        )}
                      </button>

                      <h3
                        className="text-xl font-bold mb-1.5"
                        style={{
                          fontFamily: "var(--font-display)",
                          color: "var(--color-deep-slate)",
                        }}
                      >
                        Pay ₹500 Booking Advance
                      </h3>
                      <p
                        className="text-xs sm:text-sm mb-4 max-w-sm"
                        style={{ color: "var(--color-deep-slate-light)" }}
                      >
                        Scan with GPay, PhonePe, or Paytm—or tap below on mobile—then enter your
                        UTR reference so our desk can verify it quickly.
                      </p>

                      {/* Mobile 1-Tap UPI Intent Button */}
                      <a
                        href={UPI_DEEP_LINK}
                        className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold mb-4 transition-colors"
                        style={{
                          background: "var(--color-onyx)",
                          color: "white",
                        }}
                      >
                        <Smartphone size={14} />
                        Open UPI App Directly
                      </a>

                      {/* Optional UTR / Transaction Reference */}
                      <div className="w-full max-w-xs mb-5 text-left">
                        <label
                          htmlFor="upi-utr"
                          className="block text-[11px] font-semibold uppercase tracking-wider mb-1"
                          style={{ color: "var(--color-deep-slate-light)" }}
                        >
                          <Receipt size={11} className="inline mr-1" />
                          UTR / Transaction Ref (Optional)
                        </label>
                        <input
                          id="upi-utr"
                          type="text"
                          maxLength={24}
                          placeholder="e.g. 432198765432"
                          className="input-luxury py-2.5 text-sm"
                          value={formState.utrRef}
                          onChange={(e) =>
                            setFormState((prev) => ({ ...prev, utrRef: e.target.value }))
                          }
                        />
                      </div>

                      <div className="flex w-full gap-3">
                        <button
                          className="flex-1 py-3 px-4 rounded-full text-sm font-semibold transition-all border cursor-pointer"
                          style={{
                            borderColor: "var(--color-glass-border)",
                            color: "var(--color-deep-slate)",
                          }}
                          onClick={() => setStep("form")}
                          disabled={isSubmitting}
                          type="button"
                        >
                          Go Back
                        </button>
                        <button
                          className="flex-1 py-3 px-4 rounded-full text-sm font-semibold transition-all shadow-md cursor-pointer"
                          style={{ background: "var(--color-rose-gold)", color: "white" }}
                          onClick={handleUpiConfirmation}
                          disabled={isSubmitting}
                          type="button"
                        >
                          {isSubmitting ? "Preparing Summary..." : "Continue to Confirm"}
                        </button>
                      </div>
                    </motion.div>
                  )}

                  {/* Step 3: Honest Reservation Summary + 1-Tap WhatsApp Handoff */}
                  {step === "success" && (
                    <motion.div
                      className="p-6 sm:p-9 flex flex-col items-center text-center"
                      initial={{ opacity: 0, scale: 0.96 }}
                      animate={{ opacity: 1, scale: 1 }}
                    >
                      <motion.div
                        className="w-16 h-16 rounded-full flex items-center justify-center mb-5"
                        style={{
                          background: "var(--color-rose-gold)",
                          boxShadow: "0 12px 30px rgba(183, 110, 121, 0.3)",
                        }}
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: "spring", delay: 0.1 }}
                      >
                        <CheckCircle2 size={32} color="white" />
                      </motion.div>

                      <h3
                        className="text-2xl font-bold mb-2"
                        style={{
                          fontFamily: "var(--font-display)",
                          color: "var(--color-deep-slate)",
                        }}
                      >
                        You&apos;re Almost Set!
                      </h3>
                      <p
                        className="text-sm mb-5 max-w-md leading-relaxed"
                        style={{ color: "var(--color-deep-slate-light)" }}
                      >
                        Your reservation request for{" "}
                        <strong style={{ color: "var(--color-deep-slate)" }}>
                          {effectiveService}
                        </strong>{" "}
                        on{" "}
                        <strong style={{ color: "var(--color-deep-slate)" }}>
                          {formState.date}
                        </strong>{" "}
                        at{" "}
                        <strong style={{ color: "var(--color-deep-slate)" }}>
                          {formState.time}
                        </strong>{" "}
                        is prepared.{" "}
                        {formState.paymentMethod === "upi"
                          ? "Advance payment is pending desk verification — tap below to send your details (and screenshot if paid) on WhatsApp."
                          : "Tap below to send this request to our reception desk on WhatsApp to lock in your chair."}
                      </p>

                      {formState.offHoursBooking && (
                        <div
                          className="w-full mb-5 px-4 py-2.5 rounded-xl text-xs font-medium"
                          style={{
                            background: "rgba(183, 110, 121, 0.1)",
                            color: "var(--color-rose-gold-dark)",
                          }}
                        >
                          🌙 Flagged as After-Hours Priority — salon desk confirms from 9:00 AM IST.
                        </div>
                      )}

                      <div className="flex flex-col w-full gap-3">
                        <a
                          href={whatsappConfirmUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => trackButtonClick("Booking WhatsApp Handoff")}
                          className="w-full py-4 px-6 rounded-full text-sm font-semibold inline-flex items-center justify-center gap-2 shadow-lg transition-transform hover:scale-[1.02] active:scale-[0.98]"
                          style={{ background: "#16A34A", color: "#FFFFFF" }}
                        >
                          Send Booking on WhatsApp <ExternalLink size={16} />
                        </a>
                        <button
                          className="btn-secondary w-full py-3.5 text-sm tracking-wide"
                          onClick={handleClose}
                          type="button"
                        >
                          Return to Website
                        </button>
                      </div>
                    </motion.div>
                  )}
                </motion.div>
              </motion.div>
            </Dialog.Content>
          </Dialog.Portal>
        )}
      </AnimatePresence>
    </Dialog.Root>
  );
}
