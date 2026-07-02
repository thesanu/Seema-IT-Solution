"use client";

import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { motion, AnimatePresence } from "framer-motion";
import { Send, CheckCircle2, AlertTriangle, Loader2 } from "lucide-react";
import { EMAILJS_CONFIG, isEmailJsConfigured } from "@/lib/emailjs";

type Status = "idle" | "sending" | "success" | "error";

const inputClasses =
  "w-full border border-brand-border rounded-xl px-4 py-3 text-sm text-brand-dark placeholder:text-brand-muted focus:outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/10 transition-all duration-200 bg-brand-bg focus:bg-white";

export default function ContactForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formRef.current) return;

    if (!isEmailJsConfigured()) {
      setErrorMsg("Form isn't connected yet — please email us directly for now.");
      setStatus("error");
      return;
    }

    setStatus("sending");
    setErrorMsg("");

    try {
      await emailjs.sendForm(
        EMAILJS_CONFIG.serviceId,
        EMAILJS_CONFIG.contactTemplateId,
        formRef.current,
        { publicKey: EMAILJS_CONFIG.publicKey }
      );
      setStatus("success");
      formRef.current.reset();
      setTimeout(() => setStatus("idle"), 5000);
    } catch (err) {
      console.error("EmailJS error:", err);
      setErrorMsg("Something went wrong sending your message. Please try again or WhatsApp us.");
      setStatus("error");
    }
  };

  return (
    <form ref={formRef} onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate>
      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-sm font-semibold text-brand-dark mb-1.5">Your Name *</label>
          <input type="text" name="from_name" required placeholder="Full name" className={inputClasses} disabled={status === "sending"} />
        </div>
        <div>
          <label className="block text-sm font-semibold text-brand-dark mb-1.5">Email *</label>
          <input type="email" name="from_email" required placeholder="your@email.com" className={inputClasses} disabled={status === "sending"} />
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-sm font-semibold text-brand-dark mb-1.5">Phone</label>
          <input type="tel" name="phone" placeholder="+91 XXXXX XXXXX" className={inputClasses} disabled={status === "sending"} />
        </div>
        <div>
          <label className="block text-sm font-semibold text-brand-dark mb-1.5">Service Needed</label>
          <select name="service" className={inputClasses} disabled={status === "sending"} defaultValue="">
            <option value="">Select a service</option>
            <option>Web Development</option>
            <option>Software Development</option>
            <option>Mobile App Development</option>
            <option>Digital Marketing</option>
            <option>Graphic Designing</option>
            <option>Domain & Hosting</option>
            <option>Bulk SMS</option>
            <option>Payment Gateway</option>
            <option>GST Filing</option>
            <option>Other</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-sm font-semibold text-brand-dark mb-1.5">Project Details *</label>
        <textarea
          name="message"
          rows={5}
          required
          placeholder="Tell us about your project — what you need, your timeline, and any specific requirements..."
          className={`${inputClasses} resize-none`}
          disabled={status === "sending"}
        />
      </div>

      {/* Hidden field so the EmailJS template can show a clean subject line */}
      <input type="hidden" name="page" value="Contact Page" />

      <motion.button
        type="submit"
        disabled={status === "sending"}
        whileHover={{ scale: status === "sending" ? 1 : 1.015 }}
        whileTap={{ scale: status === "sending" ? 1 : 0.98 }}
        className="relative bg-brand-primary text-white py-4 rounded-xl font-semibold hover:bg-brand-dark transition-colors w-full text-sm shadow-lg shadow-brand-primary/20 flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
      >
        <AnimatePresence mode="wait" initial={false}>
          {status === "sending" ? (
            <motion.span key="sending" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex items-center gap-2">
              <Loader2 size={18} className="animate-spin" /> Sending...
            </motion.span>
          ) : (
            <motion.span key="send" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex items-center gap-2">
              Send Message <Send size={16} />
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>

      <AnimatePresence>
        {status === "success" && (
          <motion.div
            initial={{ opacity: 0, y: -8, height: 0 }}
            animate={{ opacity: 1, y: 0, height: "auto" }}
            exit={{ opacity: 0, y: -8, height: 0 }}
            className="flex items-center gap-2.5 bg-green-50 border border-green-200 text-green-700 text-sm font-medium rounded-xl px-4 py-3 overflow-hidden"
          >
            <CheckCircle2 size={18} className="shrink-0" />
            Thanks! Your message has been sent — we&apos;ll get back to you within 24 hours.
          </motion.div>
        )}
        {status === "error" && (
          <motion.div
            initial={{ opacity: 0, y: -8, height: 0 }}
            animate={{ opacity: 1, y: 0, height: "auto" }}
            exit={{ opacity: 0, y: -8, height: 0 }}
            className="flex items-center gap-2.5 bg-red-50 border border-red-200 text-red-700 text-sm font-medium rounded-xl px-4 py-3 overflow-hidden"
          >
            <AlertTriangle size={18} className="shrink-0" />
            {errorMsg}
          </motion.div>
        )}
      </AnimatePresence>
    </form>
  );
}
