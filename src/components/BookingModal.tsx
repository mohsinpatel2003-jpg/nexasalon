"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import * as Dialog from "@radix-ui/react-dialog";
import * as VisuallyHidden from "@radix-ui/react-visually-hidden";
import {
  X,
  Calendar,
  Clock,
  User,
  Phone,
  Sparkles,
  CheckCircle2,
  ChevronDown,
  Wallet,
  QrCode,
  IndianRupee,
} from "lucide-react";
import { trackFormSubmit } from "@/lib/analytics";

/**
 * BookingModal — Radix Dialog with Framer Motion animations
 * 
 * Features:
 * - Spring-based entrance animation
 * - Form validation with soft color feedback
 * - Service selection dropdown
 * - Payment Method Selection (UPI / Pay at Salon)
 * - UPI QR Code Payment Step
 * - Success state animation
 */

const serviceOptions = [
  "Hair Rebonding & Smoothening",
  "Color & Highlights (Balayage)",
  "Keratin Treatment",
  "Hydrating Facial",
  "Gold Facial",
  "Bridal Spa Package",
  "Gel Nail Art",
  "Acrylic Nail Extensions",
  "Makeup & Styling",
  "Pre-Bridal Package",
  "Hair Spa Treatment",
  "Threading & Waxing",
];

const timeSlots = [
  "10:00 AM",
  "11:00 AM",
  "12:00 PM",
  "1:00 PM",
  "2:00 PM",
  "3:00 PM",
  "4:00 PM",
  "5:00 PM",
  "6:00 PM",
  "7:00 PM",
];

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function BookingModal({ isOpen, onClose }: BookingModalProps) {
  const [step, setStep] = useState<"form" | "upi_payment" | "success">("form");
  const [formState, setFormState] = useState({
    name: "",
    phone: "",
    service: "",
    date: "",
    time: "",
    paymentMethod: "", // "upi" | "pay_at_salon"
  });
  const [errors, setErrors] = useState<Record<string, boolean>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateForm = () => {
    const newErrors: Record<string, boolean> = {};
    if (!formState.name.trim()) newErrors.name = true;
    if (!formState.phone.trim() || formState.phone.length < 10) newErrors.phone = true;
    if (!formState.service) newErrors.service = true;
    if (!formState.date) newErrors.date = true;
    if (!formState.time) newErrors.time = true;
    if (!formState.paymentMethod) newErrors.paymentMethod = true;
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInitialSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    // Simulate API call for booking draft
    await new Promise((resolve) => setTimeout(resolve, 800));
    setIsSubmitting(false);
    
    // Track the successful form completion
    trackFormSubmit(`Booking: ${formState.service}`, true);

    if (formState.paymentMethod === "upi") {
      setStep("upi_payment");
    } else {
      setStep("success");
    }
  };

  const handleUpiConfirmation = async () => {
    setIsSubmitting(true);
    // Simulate payment verification
    await new Promise((resolve) => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setStep("success");
  };

  const handleClose = () => {
    setStep("form");
    setErrors({});
    setFormState({ name: "", phone: "", service: "", date: "", time: "", paymentMethod: "" });
    onClose();
  };

  return (
    <Dialog.Root open={isOpen} onOpenChange={(open) => !open && handleClose()}>
      <AnimatePresence>
        {isOpen && (
          <Dialog.Portal forceMount>
            {/* Overlay */}
            <Dialog.Overlay asChild forceMount>
              <motion.div
                className="fixed inset-0 z-[60] bg-black/40 backdrop-blur-sm"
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
                className="fixed inset-0 z-[70] flex items-center justify-center p-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <motion.div
                  className="w-full max-w-lg max-h-[95vh] overflow-y-auto rounded-3xl relative flex flex-col"
                  style={{
                    background: "var(--color-warm-white)",
                    border: "1px solid var(--color-glass-border)",
                    boxShadow: "0 24px 80px rgba(0,0,0,0.15)",
                  }}
                  initial={{ scale: 0.9, y: 40 }}
                  animate={{ scale: 1, y: 0 }}
                  exit={{ scale: 0.9, y: 40 }}
                  transition={{
                    type: "spring",
                    stiffness: 300,
                    damping: 25,
                    mass: 0.8,
                  }}
                  onClick={(e) => e.stopPropagation()}
                >
                  {/* Close Button */}
                  <Dialog.Close asChild>
                    <button
                      className="absolute top-4 right-4 p-2 rounded-xl z-10 transition-transform duration-200 hover:scale-110 hover:rotate-90 active:scale-95"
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
                    className="p-6 md:p-8 border-b"
                    style={{
                      borderColor: "var(--color-glass-border)",
                      background: "var(--color-cream)",
                    }}
                  >
                    <VisuallyHidden.Root>
                      <Dialog.Title>Book an Appointment</Dialog.Title>
                      <Dialog.Description>
                        Fill out the form below to schedule your visit.
                      </Dialog.Description>
                    </VisuallyHidden.Root>

                    <div className="flex items-center gap-4">
                      <div
                        className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
                        style={{
                          background: "var(--color-rose-gold)",
                          color: "white",
                        }}
                      >
                        {step === "success" ? <CheckCircle2 size={24} /> : step === "upi_payment" ? <QrCode size={24} /> : <Calendar size={24} />}
                      </div>
                      <div>
                        <h2
                          className="text-2xl font-bold"
                          style={{
                            fontFamily: "var(--font-display)",
                            color: "var(--color-deep-slate)",
                          }}
                        >
                          {step === "success"
                            ? "Booking Confirmed"
                            : step === "upi_payment"
                            ? "Complete Advance Payment"
                            : "Reserve Your Glow"}
                        </h2>
                        <p
                          className="text-sm mt-1"
                          style={{ color: "var(--color-deep-slate-light)" }}
                        >
                          {step === "success"
                            ? "We look forward to pampering you."
                            : step === "upi_payment"
                            ? "Scan the QR code to pay a ₹500 advance."
                            : "Provide your details to secure your slot."}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Step 1: Form Area */}
                  {step === "form" && (
                    <form onSubmit={handleInitialSubmit} className="p-6 md:p-8 space-y-5">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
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
                            placeholder="Jane Doe"
                            className="input-luxury"
                            value={formState.name}
                            onChange={(e) => {
                              setFormState({ ...formState, name: e.target.value });
                              if (errors.name) setErrors({ ...errors, name: false });
                            }}
                            style={{
                              borderColor: errors.name
                                ? "#EF4444"
                                : "var(--color-glass-border)",
                            }}
                          />
                        </div>

                        {/* Phone */}
                        <div>
                          <label
                            htmlFor="booking-phone"
                            className="block text-xs font-semibold mb-1.5 uppercase tracking-wider"
                            style={{ color: "var(--color-deep-slate-light)" }}
                          >
                            <Phone size={12} className="inline mr-1" />
                            Phone Number
                          </label>
                          <input
                            id="booking-phone"
                            type="tel"
                            placeholder="+91 89809 85506"
                            className="input-luxury"
                            value={formState.phone}
                            onChange={(e) => {
                              setFormState({ ...formState, phone: e.target.value });
                              if (errors.phone) setErrors({ ...errors, phone: false });
                            }}
                            style={{
                              borderColor: errors.phone
                                ? "#EF4444"
                                : "var(--color-glass-border)",
                            }}
                          />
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
                            value={formState.service}
                            onChange={(e) => {
                              setFormState({ ...formState, service: e.target.value });
                              if (errors.service) setErrors({ ...errors, service: false });
                            }}
                            style={{
                              borderColor: errors.service
                                ? "#EF4444"
                                : "var(--color-glass-border)",
                              color: formState.service
                                ? "var(--color-deep-slate)"
                                : "#9CA3AF",
                            }}
                          >
                            <option value="" disabled>
                              Choose a service...
                            </option>
                            {serviceOptions.map((opt) => (
                              <option key={opt} value={opt}>
                                {opt}
                              </option>
                            ))}
                          </select>
                          <ChevronDown
                            size={16}
                            className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none"
                            style={{ color: "var(--color-deep-slate-light)" }}
                          />
                        </div>
                        {errors.service && (
                          <motion.p className="text-xs mt-1 text-red-500" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                            Please select a service
                          </motion.p>
                        )}
                      </div>

                      {/* Date & Time Row */}
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label
                            htmlFor="booking-date"
                            className="block text-xs font-semibold mb-1.5 uppercase tracking-wider"
                            style={{ color: "var(--color-deep-slate-light)" }}
                          >
                            <Calendar size={12} className="inline mr-1" />
                            Date
                          </label>
                          <input
                            id="booking-date"
                            type="date"
                            className="input-luxury"
                            value={formState.date}
                            min={new Date().toISOString().split("T")[0]}
                            onChange={(e) => {
                              setFormState({ ...formState, date: e.target.value });
                              if (errors.date) setErrors({ ...errors, date: false });
                            }}
                            style={{
                              borderColor: errors.date
                                ? "#EF4444"
                                : "var(--color-glass-border)",
                            }}
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="booking-time"
                            className="block text-xs font-semibold mb-1.5 uppercase tracking-wider"
                            style={{ color: "var(--color-deep-slate-light)" }}
                          >
                            <Clock size={12} className="inline mr-1" />
                            Time
                          </label>
                          <div className="relative">
                            <select
                              id="booking-time"
                              className="input-luxury appearance-none cursor-pointer pr-10"
                              value={formState.time}
                              onChange={(e) => {
                                setFormState({ ...formState, time: e.target.value });
                                if (errors.time) setErrors({ ...errors, time: false });
                              }}
                              style={{
                                borderColor: errors.time
                                  ? "#EF4444"
                                  : "var(--color-glass-border)",
                                color: formState.time
                                  ? "var(--color-deep-slate)"
                                  : "#9CA3AF",
                              }}
                            >
                              <option value="" disabled>Time...</option>
                              {timeSlots.map((slot) => (
                                <option key={slot} value={slot}>{slot}</option>
                              ))}
                            </select>
                            <ChevronDown
                              size={16}
                              className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none"
                              style={{ color: "var(--color-deep-slate-light)" }}
                            />
                          </div>
                        </div>
                      </div>

                      {/* Payment Method */}
                      <div>
                        <label
                          className="block text-xs font-semibold mb-2 uppercase tracking-wider"
                          style={{ color: "var(--color-deep-slate-light)" }}
                        >
                          <Wallet size={12} className="inline mr-1" />
                          Payment Preference
                        </label>
                        <div className="grid grid-cols-2 gap-3">
                          <button
                            type="button"
                            onClick={() => {
                              setFormState({ ...formState, paymentMethod: "upi" });
                              if (errors.paymentMethod) setErrors({ ...errors, paymentMethod: false });
                            }}
                            className="input-luxury flex flex-col items-center justify-center py-4 text-center cursor-pointer transition-all active:scale-[0.98]"
                            style={{
                              borderColor: formState.paymentMethod === "upi" ? "var(--color-rose-gold)" : errors.paymentMethod ? "#EF4444" : "var(--color-glass-border)",
                              background: formState.paymentMethod === "upi" ? "rgba(183,110,121,0.05)" : "transparent",
                            }}
                          >
                            <QrCode size={20} className="mb-2" style={{ color: formState.paymentMethod === "upi" ? "var(--color-rose-gold)" : "var(--color-deep-slate-light)" }} />
                            <span className="text-sm font-semibold" style={{ color: "var(--color-deep-slate)" }}>Pay via UPI</span>
                            <span className="text-[10px]" style={{ color: "var(--color-deep-slate-light)" }}>(₹500 Advance)</span>
                          </button>
                          
                          <button
                            type="button"
                            onClick={() => {
                              setFormState({ ...formState, paymentMethod: "pay_at_salon" });
                              if (errors.paymentMethod) setErrors({ ...errors, paymentMethod: false });
                            }}
                            className="input-luxury flex flex-col items-center justify-center py-4 text-center cursor-pointer transition-all active:scale-[0.98]"
                            style={{
                              borderColor: formState.paymentMethod === "pay_at_salon" ? "var(--color-rose-gold)" : errors.paymentMethod ? "#EF4444" : "var(--color-glass-border)",
                              background: formState.paymentMethod === "pay_at_salon" ? "rgba(183,110,121,0.05)" : "transparent",
                            }}
                          >
                            <IndianRupee size={20} className="mb-2" style={{ color: formState.paymentMethod === "pay_at_salon" ? "var(--color-rose-gold)" : "var(--color-deep-slate-light)" }} />
                            <span className="text-sm font-semibold" style={{ color: "var(--color-deep-slate)" }}>Pay at Salon</span>
                            <span className="text-[10px]" style={{ color: "var(--color-deep-slate-light)" }}>(Full Amount)</span>
                          </button>
                        </div>
                        {errors.paymentMethod && (
                          <motion.p className="text-xs mt-2 text-red-500 text-center" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                            Please select a payment method
                          </motion.p>
                        )}
                      </div>

                      <div className="pt-2">
                        <button
                          type="submit"
                          className="btn-primary w-full py-4 text-sm tracking-wide"
                          disabled={isSubmitting}
                        >
                          {isSubmitting ? "Processing..." : formState.paymentMethod === "upi" ? "Proceed to Payment" : "Confirm Appointment"}
                        </button>
                      </div>
                    </form>
                  )}

                  {/* Step 2: UPI Payment Step */}
                  {step === "upi_payment" && (
                    <motion.div
                      className="p-8 flex flex-col items-center justify-center text-center"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                    >
                      <div className="mb-6 p-4 rounded-3xl bg-white shadow-sm border border-gray-100 relative">
                        {/* Real scannable QR Code for Altaf Patel */}
                        <img 
                          src="https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=upi%3A%2F%2Fpay%3Fpa%3Daltafpatel925-1%40okicici%26pn%3DAltaf%2520Patel%26cu%3DINR%26am%3D500" 
                          alt="UPI QR Code for Altaf Patel" 
                          className="w-[200px] h-[200px] opacity-90"
                        />
                        
                        {/* Logo in center of QR */}
                        <div className="absolute top-[45%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-md border-2 border-gray-100">
                          <span className="font-display font-bold text-[10px]" style={{ color: "var(--color-rose-gold)" }}>NEXA</span>
                        </div>
                      </div>
                      
                      <div className="mb-4 text-xs font-medium" style={{ color: "var(--color-deep-slate-light)" }}>
                        UPI ID: altafpatel925-1@okicici
                      </div>
                      
                      <h3 className="text-xl font-bold mb-2" style={{ fontFamily: "var(--font-display)", color: "var(--color-deep-slate)" }}>Scan to Pay ₹500</h3>
                      <p className="text-sm mb-6" style={{ color: "var(--color-deep-slate-light)" }}>
                        Open GPay, PhonePe, or Paytm and scan this QR code to confirm your appointment advance.
                      </p>

                      <div className="flex w-full gap-3">
                        <button
                          className="flex-1 py-3 px-4 rounded-full text-sm font-semibold transition-all border"
                          style={{ borderColor: "var(--color-glass-border)", color: "var(--color-deep-slate)" }}
                          onClick={() => setStep("form")}
                          disabled={isSubmitting}
                          type="button"
                        >
                          Go Back
                        </button>
                        <button
                          className="flex-1 py-3 px-4 rounded-full text-sm font-semibold transition-all shadow-md"
                          style={{ background: "var(--color-rose-gold)", color: "white" }}
                          onClick={handleUpiConfirmation}
                          disabled={isSubmitting}
                          type="button"
                        >
                          {isSubmitting ? "Verifying..." : "I've Paid"}
                        </button>
                      </div>
                    </motion.div>
                  )}

                  {/* Step 3: Success Screen */}
                  {step === "success" && (
                    <motion.div
                      className="p-8 md:p-12 flex flex-col items-center text-center"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                    >
                      <motion.div
                        className="w-20 h-20 rounded-full flex items-center justify-center mb-6"
                        style={{
                          background: "var(--color-rose-gold)",
                          boxShadow: "0 12px 30px rgba(183, 110, 121, 0.3)",
                        }}
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: "spring", delay: 0.1 }}
                      >
                        <CheckCircle2 size={36} color="white" />
                      </motion.div>
                      <h3
                        className="text-2xl md:text-3xl font-bold mb-3"
                        style={{
                          fontFamily: "var(--font-display)",
                          color: "var(--color-deep-slate)",
                        }}
                      >
                        You're All Set!
                      </h3>
                      <p
                        className="text-sm md:text-base mb-8 max-w-sm"
                        style={{ color: "var(--color-deep-slate-light)" }}
                      >
                        Your appointment for <strong>{formState.service}</strong> on{" "}
                        <strong>{formState.date}</strong> at <strong>{formState.time}</strong>{" "}
                        has been confirmed. We've sent the details to your phone, and you will receive a reminder 24 hours before your visit.
                      </p>
                      <button
                        className="btn-secondary w-full py-4 text-sm tracking-wide"
                        onClick={handleClose}
                        type="button"
                      >
                        Return to Website
                      </button>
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
