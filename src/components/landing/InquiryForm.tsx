import { useState } from "react";
import { motion } from "framer-motion";
import { Send, MessageCircle, Shield, Clock, Headphones } from "lucide-react";
import logo from "@/assets/conticare-logo.png";
import WordReveal from "@/components/ui/WordReveal";
import { trackEvent } from "@/lib/analytics";

const WHATSAPP_NUMBER = "919403893315";
const WHATSAPP_MESSAGE = encodeURIComponent(
  "Hi Conticare, I'm interested in your bolt seal products. Please share more details."
);
const PRIMARY_INQUIRY_EMAIL = "sami@conticare.in";
const BACKUP_INQUIRY_EMAIL = "support@conticare.in";
const FORM_SUBMIT_ENDPOINT = `https://formsubmit.co/ajax/${PRIMARY_INQUIRY_EMAIL}`;

const trustPoints = [
  { icon: Clock, text: "Response within 24 hours" },
  { icon: Shield, text: "ISO 17712 certified products" },
  { icon: Headphones, text: "Dedicated support team" },
];

type InquiryFormValues = {
  name: string;
  email: string;
  phone: string;
  message: string;
};

type FieldName = keyof InquiryFormValues;

const InquiryForm = () => {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitAttempted, setSubmitAttempted] = useState(false);
  const [focused, setFocused] = useState<string | null>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [form, setForm] = useState<InquiryFormValues>({
    name: "",
    email: "",
    phone: "+91 ",
    message: "",
  });

  const validateField = (name: FieldName, value: string) => {
    const trimmed = value.trim();

    if (name === "name" && trimmed.length < 3) return "Enter at least 3 characters.";
    if (name === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) return "Enter a valid email address.";

    if (name === "phone") {
      const digits = trimmed.replace(/\D/g, "");
      const core = digits.startsWith("91") && digits.length > 10 ? digits.slice(2) : digits;
      if (core.length !== 10) return "Enter a valid 10-digit phone number.";
    }

    return "";
  };

  const validate = (next = form) => {
    const nextErrors: Record<string, string> = {};
    (Object.keys(next) as FieldName[]).forEach((key) => {
      const message = validateField(key, next[key]);
      if (message) nextErrors[key] = message;
    });
    return nextErrors;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    const cleaned =
      name === "phone"
          ? (() => {
            const digits = value.replace(/\D/g, "");
            const coreDigits = digits.startsWith("91") ? digits.slice(2) : digits;
            return `+91 ${coreDigits.slice(0, 10)}`;
          })()
          : value;
    const next = { ...form, [name]: cleaned } as InquiryFormValues;
    setForm(next);
    if (submitAttempted) {
      const message = validateField(name as FieldName, cleaned);
      setErrors((prev) => {
        const updated = { ...prev };
        if (message) updated[name] = message;
        else delete updated[name];
        return updated;
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    trackEvent("inquiry_submit_attempt");
    setSubmitAttempted(true);

    const nextErrors = validate();
    setErrors(nextErrors);
    setSubmitError(null);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitting(true);

    const payload = {
      name: form.name.trim(),
      email: form.email.trim(),
      phone: (() => {
        const digits = form.phone.trim().replace(/\D/g, "");
        const core = digits.startsWith("91") && digits.length > 10 ? digits.slice(2) : digits;
        return `+91 ${core}`;
      })(),
      message: form.message.trim() || "No additional details provided",
      _subject: "New website inquiry - Conticare",
      _cc: BACKUP_INQUIRY_EMAIL,
      _template: "table",
      _captcha: "false",
    };

    try {
      const response = await fetch(FORM_SUBMIT_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error(`Submission failed with status ${response.status}`);
      }

      trackEvent("inquiry_submit_success");
      setSubmitted(true);
    } catch (error) {
      console.error("Inquiry submission failed:", error);
      trackEvent("inquiry_submit_failed");
      setSubmitError("Unable to submit right now. Please try again or contact us on WhatsApp.");
    } finally {
      setSubmitting(false);
    }
  };

 if (submitted) {
  return (
    <motion.section
      id="contact"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-120px" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="py-20 sm:py-24 lg:py-28 bg-secondary"
    >
      <div className="container mx-auto px-4 sm:px-6">
        <div className="max-w-xl mx-auto text-center py-14 sm:py-20 px-4 sm:px-0 relative overflow-hidden rounded-[24px] sm:rounded-[28px] 
        bg-white border border-border/60 
        shadow-[0_30px_80px_-28px_hsl(var(--foreground)/0.25)]">

          {/* LOGO */}
          <motion.img
            src={logo}
            alt="Conticare"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mx-auto mb-8 h-9 md:h-10 w-auto"
          />

          {/* Premium success icon */}
          <div className="relative flex justify-center mb-12">
            <div className="success-container">
              <svg
                className="success-svg"
                width="150"
                height="150"
                viewBox="0 0 150 150"
              >
                <defs>
                  <linearGradient id="successGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#22c55e" />
                    <stop offset="100%" stopColor="#16a34a" />
                  </linearGradient>
                </defs>

                {/* Soft Background Circle */}
                <circle
                  cx="75"
                  cy="75"
                  r="60"
                  className="success-bg"
                />

                {/* Animated Ring */}
                <circle
                  cx="75"
                  cy="75"
                  r="60"
                  fill="none"
                  stroke="url(#successGradient)"
                  strokeWidth="10"
                  strokeLinecap="round"
                  transform="rotate(-90 75 75)"
                  className="success-ring"
                />

                {/* Checkmark */}
                <path
                  d="M52 78 L70 95 L102 60"
                  fill="none"
                  stroke="url(#successGradient)"
                  strokeWidth="10"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="success-check"
                />
              </svg>

              <div className="success-glow"></div>
            </div>
          </div>

          {/* TEXT */}
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 0.6 }}
            className="font-heading text-3xl md:text-4xl font-semibold text-foreground mb-5"
          >
            Thank You for Your Inquiry
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.25, duration: 0.6 }}
            className="text-muted-foreground max-w-md mx-auto mb-10"
          >
            Our team will review your request and respond within 24 hours with detailed pricing and product information.
          </motion.p>

          {/* WHATSAPP BUTTON */}
          <motion.a
            href={`https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent("whatsapp_click", { source: "inquiry_success" })}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.4, duration: 0.6 }}
            className="whatsapp-cta inline-flex items-center gap-3 
            bg-[#25D366] text-white font-semibold 
            px-10 py-3.5 rounded-[18px] text-sm relative overflow-hidden"
          >
            <MessageCircle className="whatsapp-icon w-5 h-5" />
            Chat on WhatsApp
          </motion.a>
        </div>
      </div>

      <style>{`

        /* ===== PREMIUM SUCCESS ANIMATION ===== */

        .success-container {
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .success-bg {
          fill: rgba(34, 197, 94, 0.08);
          animation: bgFade 0.6s ease-out forwards;
        }

        .success-ring {
          stroke-dasharray: 377;
          stroke-dashoffset: 377;
          animation: drawRing 1s cubic-bezier(0.22, 1, 0.36, 1) forwards;
        }

        .success-check {
          stroke-dasharray: 150;
          stroke-dashoffset: 150;
          animation: drawCheck 0.6s cubic-bezier(0.22, 1, 0.36, 1) forwards;
          animation-delay: 0.9s;
        }

        .success-glow {
          position: absolute;
          width: 170px;
          height: 170px;
          border-radius: 50%;
          background: radial-gradient(
            circle,
            rgba(34, 197, 94, 0.25) 0%,
            rgba(34, 197, 94, 0.12) 40%,
            transparent 70%
          );
          opacity: 0;
          animation: glowPulse 2s ease-out forwards;
          animation-delay: 0.8s;
        }

        @keyframes drawRing {
          to { stroke-dashoffset: 0; }
        }

        @keyframes drawCheck {
          to { stroke-dashoffset: 0; }
        }

        @keyframes glowPulse {
          0% {
            transform: scale(0.8);
            opacity: 0.5;
          }
          100% {
            transform: scale(1.3);
            opacity: 0;
          }
        }

        @keyframes bgFade {
          from {
            opacity: 0;
            transform: scale(0.9);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        /* ===== WHATSAPP BUTTON PREMIUM HOVER ===== */

        .whatsapp-cta {
          box-shadow: 0 16px 40px rgba(37, 211, 102, 0.28);
          transition: all 0.35s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .whatsapp-cta::before {
          content: "";
          position: absolute;
          top: 0;
          left: -70%;
          width: 50%;
          height: 100%;
          background: linear-gradient(
            120deg,
            transparent,
            rgba(255,255,255,0.4),
            transparent
          );
          transform: skewX(-20deg);
          transition: 0.7s ease;
        }

        .whatsapp-cta:hover {
          transform: translateY(-5px);
          box-shadow: 0 24px 55px rgba(37, 211, 102, 0.38);
          filter: brightness(1.05);
        }

        .whatsapp-cta:hover::before {
          left: 130%;
        }

        .whatsapp-icon {
          transition: transform 0.3s ease;
        }

        .whatsapp-cta:hover .whatsapp-icon {
          transform: translateX(4px) scale(1.08);
        }

      `}</style>
    </motion.section>
  );
 }

  const inputClass = (name: string) =>
    `w-full rounded-[12px] border bg-white/[0.08] px-5 py-3.5 text-foreground placeholder:text-muted-foreground/40 focus:outline-none transition-all duration-300 text-sm font-medium backdrop-blur-md ${
      focused === name
        ? "border-primary/60 shadow-[0_0_0_3px_hsl(195,80%,18%,0.15)] bg-white/[0.12]"
        : "border-white/15 hover:border-white/25 hover:bg-white/[0.1]"
    }`;

  const labelClass = "text-xs font-semibold tracking-[0.06em] text-muted-foreground/70 mb-2.5 block uppercase";

  return (
    <motion.section
      id="contact"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-120px" }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="py-20 sm:py-24 lg:py-32 bg-secondary"
    >
      <div className="container mx-auto px-4 sm:px-6">
        <div className="max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-10 sm:mb-16"
          >
            <span className="text-primary font-semibold text-xs uppercase tracking-[0.25em] mb-4 block">
              Get in Touch
            </span>
            <WordReveal
              text="Request Pricing & Samples"
              className="font-heading text-2xl sm:text-3xl md:text-5xl font-bold text-foreground mb-5"
            />
            <p className="text-muted-foreground text-base max-w-lg mx-auto leading-relaxed">
              Share your requirements and our specialists will help you select the right bolt seal model with competitive pricing for your volume.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="relative rounded-[24px] sm:rounded-[32px] overflow-hidden"
          >
            {/* Glassmorphism Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-primary/[0.08] via-primary/[0.04] to-transparent backdrop-blur-xl border border-white/10 rounded-[24px] sm:rounded-[32px] shadow-[0_30px_80px_-20px_hsl(var(--foreground)/0.12)]" />
            
            {/* Decorative Gradient */}
            <div className="absolute -inset-12 bg-gradient-to-r from-primary/20 via-transparent to-transparent blur-3xl opacity-30 pointer-events-none" />
            
            <div className="relative z-10">
              <div className="bg-gradient-to-r from-primary/10 via-primary/[0.06] to-transparent px-5 sm:px-8 md:px-12 py-8 sm:py-10 border-b border-white/10">
                <h3 className="font-heading text-2xl sm:text-3xl font-bold text-foreground tracking-tight">
                  Request Pricing & Samples
                </h3>
                <p className="text-muted-foreground text-sm sm:text-base mt-2 leading-relaxed">
                  Share your requirements and our specialists will help you select the right bolt seal model with competitive pricing for your volume.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="px-5 sm:px-8 md:px-10 py-8 sm:py-10 space-y-6 sm:space-y-7">
              <div className="space-y-1">
                <label htmlFor="inquiry-name" className={labelClass}>Full Name *</label>
                <input id="inquiry-name" type="text" name="name" placeholder="Your full name" required value={form.name} onChange={handleChange} onFocus={() => setFocused("name")} onBlur={() => setFocused(null)} aria-invalid={submitAttempted && !!errors.name} aria-describedby={submitAttempted && errors.name ? "inquiry-name-error" : undefined} className={`${inputClass("name")} ${submitAttempted && errors.name ? "border-red-300 shadow-[0_0_0_2px_rgba(239,68,68,0.12)]" : ""}`} />
                {submitAttempted && errors.name && <p id="inquiry-name-error" className="text-xs text-red-500 mt-1">{errors.name}</p>}
              </div>

              <div className="space-y-1">
                <label htmlFor="inquiry-phone" className={labelClass}>Phone Number *</label>
                <input id="inquiry-phone" type="tel" name="phone" placeholder="+91 9876543210" maxLength={16} required value={form.phone} onChange={handleChange} onFocus={() => setFocused("phone")} onBlur={() => setFocused(null)} aria-invalid={submitAttempted && !!errors.phone} aria-describedby={submitAttempted && errors.phone ? "inquiry-phone-error" : undefined} className={`${inputClass("phone")} ${submitAttempted && errors.phone ? "border-red-300 shadow-[0_0_0_2px_rgba(239,68,68,0.12)]" : ""}`} />
                {submitAttempted && errors.phone && <p id="inquiry-phone-error" className="text-xs text-red-500 mt-1">{errors.phone}</p>}
              </div>

              <div className="space-y-1">
                <label htmlFor="inquiry-email" className={labelClass}>Email Address *</label>
                <input id="inquiry-email" type="email" name="email" placeholder="you@company.com" required value={form.email} onChange={handleChange} onFocus={() => setFocused("email")} onBlur={() => setFocused(null)} aria-invalid={submitAttempted && !!errors.email} aria-describedby={submitAttempted && errors.email ? "inquiry-email-error" : undefined} className={`${inputClass("email")} ${submitAttempted && errors.email ? "border-red-300 shadow-[0_0_0_2px_rgba(239,68,68,0.12)]" : ""}`} />
                {submitAttempted && errors.email && <p id="inquiry-email-error" className="text-xs text-red-500 mt-1">{errors.email}</p>}
              </div>

              <div className="space-y-1.5 pt-1">
                <label htmlFor="inquiry-message" className={labelClass}>Additional Details</label>
                <textarea
                  id="inquiry-message"
                  name="message"
                  placeholder="Additional Details"
                  rows={4}
                  value={form.message}
                  onChange={handleChange}
                  onFocus={() => setFocused("message")}
                  onBlur={() => setFocused(null)}
                  className={`${inputClass("message")} resize-none`}
                />
              </div>

              <div className="pt-6 space-y-4">
                <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                  <motion.button
                    type="submit"
                    whileHover={{ y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    disabled={submitting}
                    className="flex-1 inline-flex items-center justify-center gap-2.5 h-12 sm:h-13 bg-gradient-to-r from-primary to-primary/90 text-primary-foreground font-semibold text-sm px-8 sm:px-10 rounded-[14px] shadow-[0_14px_28px_-8px_hsl(195,80%,18%,0.35)] hover:shadow-[0_20px_40px_-10px_hsl(195,80%,18%,0.45)] transition-all duration-300 tracking-wide relative overflow-hidden hover:brightness-110"
                  >
                    <span className="absolute inset-0 pointer-events-none bg-[linear-gradient(180deg,rgba(255,255,255,0.2),rgba(255,255,255,0))]" />
                    <Send className="w-4 h-4" />
                    <span className="relative">{submitting ? "Submitting..." : "Request Pricing"}</span>
                  </motion.button>
                  
                  <a
                    href={`https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackEvent("whatsapp_click", { source: "inquiry_form_secondary" })}
                    className="flex items-center justify-center gap-2.5 h-12 sm:h-13 px-8 sm:px-10 rounded-[14px] border-2 border-[#25D366] text-[#25D366] font-semibold text-sm transition-all duration-300 hover:bg-[#25D366]/10 hover:shadow-[0_8px_16px_-4px_rgba(37,211,102,0.15)] hover:-translate-y-0.5"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>WhatsApp Us</span>
                  </a>
                </div>
                  {submitError && (
                    <p role="alert" className="text-sm text-red-500 bg-red-500/10 border border-red-500/20 rounded-lg px-4 py-3">
                      {submitError}
                    </p>
                  )}
                </div>

                <div className="flex items-center gap-2 text-xs text-muted-foreground/70 pt-2">
                  <Shield className="w-4 h-4 text-primary/60 flex-shrink-0" />
                  <span>Your details stay private. Our team replies within 1 business day.</span>
                </div>
              </form>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-12"
          >
            {trustPoints.map((point, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.35 + i * 0.1 }}
                className="group flex items-start gap-3 p-4 rounded-[14px] bg-white/[0.04] border border-white/10 hover:border-primary/30 hover:bg-white/[0.06] transition-all duration-300 backdrop-blur-sm"
              >
                <div className="mt-0.5 flex-shrink-0">
                  <point.icon className="w-5 h-5 text-primary group-hover:text-primary/80 transition-colors" />
                </div>
                <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">{point.text}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
      <style>
        {`
          .success-particles {
            position: absolute;
            inset: 0;
            overflow: hidden;
            pointer-events: none;
          }
          .success-particles .particle {
            position: absolute;
            width: 6px;
            height: 6px;
            border-radius: 999px;
            background: rgba(120, 230, 236, 0.14);
            filter: blur(2px);
            animation: floatUp 12s linear infinite;
            opacity: 0.12;
          }
          .success-particles .particle:nth-child(2) { left: 12%; top: 85%; animation-duration: 14s; }
          .success-particles .particle:nth-child(3) { left: 22%; top: 65%; animation-duration: 16s; }
          .success-particles .particle:nth-child(4) { left: 35%; top: 92%; animation-duration: 13s; }
          .success-particles .particle:nth-child(5) { left: 48%; top: 75%; animation-duration: 15s; }
          .success-particles .particle:nth-child(6) { left: 62%; top: 88%; animation-duration: 17s; }
          .success-particles .particle:nth-child(7) { left: 72%; top: 70%; animation-duration: 12s; }
          .success-particles .particle:nth-child(8) { left: 82%; top: 82%; animation-duration: 18s; }
          .success-particles .particle:nth-child(9) { left: 90%; top: 60%; animation-duration: 15s; }
          .success-particles .particle:nth-child(10) { left: 8%; top: 72%; animation-duration: 16s; }

          .success-icon {
            position: relative;
            width: 84px;
            height: 84px;
            margin: 0 auto 24px;
          }
          .success-glow {
            position: absolute;
            inset: -30px;
            margin: auto;
            width: 140px;
            height: 140px;
            background: radial-gradient(circle, rgba(120, 230, 236, 0.18), rgba(120, 230, 236, 0));
            opacity: 0.5;
            border-radius: 999px;
            animation: breathe 4s ease-in-out infinite;
          }
          .checkmark {
            width: 84px;
            height: 84px;
            display: block;
          }
          .success-logo {
            height: 32px;
            width: auto;
            display: block;
            margin: 0 auto 18px;
            max-width: 58%;
          }
          .success-icon {
            display: flex;
            justify-content: center;
            padding: 0 20px;
            margin-top: 0;
          }
          @media (max-width: 640px) {
            .success-logo { height: 28px; }
          }
          .success-cta {
            box-shadow: 0 10px 24px rgba(37, 211, 102, 0.18);
            transition: transform 0.3s ease, box-shadow 0.3s ease, filter 0.3s ease;
            position: relative;
            overflow: hidden;
            align-self: center;
          }
          .success-cta::after {
            content: "";
            position: absolute;
            top: 0;
            left: -60%;
            width: 40%;
            height: 100%;
            background: linear-gradient(120deg, transparent, rgba(255, 255, 255, 0.4), transparent);
            animation: shine 1.2s ease-out 1.6s forwards;
          }
          .success-cta:hover {
            transform: translateY(-3px);
            box-shadow: 0 16px 32px rgba(37, 211, 102, 0.28);
            filter: brightness(1.02);
          }
          .success-cta:active {
            transform: translateY(-1px) scale(0.99);
            box-shadow: 0 10px 20px rgba(37, 211, 102, 0.22);
          }
          @keyframes glow {
            0% { filter: drop-shadow(0 0 0 rgba(120, 230, 236, 0)); }
            100% { filter: drop-shadow(0 0 10px rgba(120, 230, 236, 0.2)); }
          }
          @keyframes breathe {
            0%, 100% { transform: scale(1); opacity: 0.45; }
            50% { transform: scale(1.03); opacity: 0.6; }
          }
          @keyframes floatUp {
            0% { transform: translateY(0); opacity: 0; }
            15% { opacity: 0.12; }
            100% { transform: translateY(-80px); opacity: 0; }
          }
          @keyframes shine {
            0% { transform: translateX(0); opacity: 0; }
            10% { opacity: 0.6; }
            100% { transform: translateX(260%); opacity: 0; }
          }
        `}
      </style>
    </motion.section>
  );
};

export default InquiryForm;
