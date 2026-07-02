"use client";

import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import { motion, AnimatePresence } from "framer-motion";
import { Send, CheckCircle2, AlertTriangle, Loader2, UploadCloud, FileText, X } from "lucide-react";
import { EMAILJS_CONFIG, isEmailJsConfigured } from "@/lib/emailjs";
import { JOBS } from "@/data/careers";

type Status = "idle" | "sending" | "success" | "error";

const MAX_FILE_MB = 2;

const inputClasses =
  "w-full border border-brand-border rounded-xl px-4 py-3 text-sm text-brand-dark placeholder:text-brand-muted focus:outline-none focus:border-brand-primary focus:ring-2 focus:ring-brand-primary/10 transition-all duration-200 bg-brand-bg focus:bg-white";

export default function CareerForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [errorMsg, setErrorMsg] = useState("");
  const [fileName, setFileName] = useState<string>("");

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) {
      setFileName("");
      return;
    }
    if (file.size > MAX_FILE_MB * 1024 * 1024) {
      setErrorMsg(`Resume must be under ${MAX_FILE_MB}MB. Please compress it and try again.`);
      setStatus("error");
      e.target.value = "";
      setFileName("");
      return;
    }
    setStatus("idle");
    setErrorMsg("");
    setFileName(file.name);
  };

  const clearFile = () => {
    if (fileInputRef.current) fileInputRef.current.value = "";
    setFileName("");
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formRef.current) return;

    if (!isEmailJsConfigured()) {
      setErrorMsg("Form isn't connected yet — please email your CV directly for now.");
      setStatus("error");
      return;
    }

    setStatus("sending");
    setErrorMsg("");

    try {
      await emailjs.sendForm(
        EMAILJS_CONFIG.serviceId,
        EMAILJS_CONFIG.careerTemplateId,
        formRef.current,
        { publicKey: EMAILJS_CONFIG.publicKey }
      );
      setStatus("success");
      formRef.current.reset();
      setFileName("");
      setTimeout(() => setStatus("idle"), 5000);
    } catch (err) {
      console.error("EmailJS error:", err);
      setErrorMsg("Something went wrong submitting your application. Please try again or email us directly.");
      setStatus("error");
    }
  };

  return (
    <form ref={formRef} onSubmit={handleSubmit} className="flex flex-col gap-5" noValidate>
      <div className="grid sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-sm font-semibold text-brand-dark mb-1.5">Full Name *</label>
          <input type="text" name="from_name" required placeholder="Your full name" className={inputClasses} disabled={status === "sending"} />
        </div>
        <div>
          <label className="block text-sm font-semibold text-brand-dark mb-1.5">Email *</label>
          <input type="email" name="from_email" required placeholder="your@email.com" className={inputClasses} disabled={status === "sending"} />
        </div>
      </div>

      <div>
        <label className="block text-sm font-semibold text-brand-dark mb-1.5">Phone</label>
        <input type="tel" name="phone" placeholder="+91 XXXXX XXXXX" className={inputClasses} disabled={status === "sending"} />
      </div>

      <div>
        <label className="block text-sm font-semibold text-brand-dark mb-1.5">Position Applying For</label>
        <select name="position" className={inputClasses} disabled={status === "sending"} defaultValue="">
          <option value="">Select a position</option>
          {JOBS.map((job) => (
            <option key={job.id} value={job.title}>{job.title}</option>
          ))}
          <option value="Other">Other / General Application</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-semibold text-brand-dark mb-1.5">Cover Note</label>
        <textarea
          name="message"
          rows={4}
          placeholder="Tell us about yourself, your experience, and why you want to join Seema IT Solutions..."
          className={`${inputClasses} resize-none`}
          disabled={status === "sending"}
        />
      </div>

      {/* Resume upload */}
      <div>
        <label className="block text-sm font-semibold text-brand-dark mb-1.5">Attach Resume (PDF/DOC, max {MAX_FILE_MB}MB)</label>
        <div className="relative">
          <input
            ref={fileInputRef}
            type="file"
            name="resume"
            accept=".pdf,.doc,.docx"
            onChange={handleFileChange}
            disabled={status === "sending"}
            className="peer absolute inset-0 w-full h-full opacity-0 cursor-pointer disabled:cursor-not-allowed"
          />
          <div
            className={`flex items-center justify-between gap-3 border-2 border-dashed rounded-xl px-4 py-4 text-sm transition-colors peer-hover:border-brand-primary peer-hover:bg-brand-light/50 ${
              fileName ? "border-brand-primary/40 bg-brand-light/40" : "border-brand-border bg-brand-bg"
            }`}
          >
            <div className="flex items-center gap-3 min-w-0">
              {fileName ? <FileText size={18} className="text-brand-primary shrink-0" /> : <UploadCloud size={18} className="text-brand-muted shrink-0" />}
              <span className={`truncate ${fileName ? "text-brand-dark font-medium" : "text-brand-muted"}`}>
                {fileName || "Click or drop your resume here"}
              </span>
            </div>
            {fileName && (
              <button
                type="button"
                onClick={clearFile}
                className="relative z-10 shrink-0 text-brand-muted hover:text-red-500 transition-colors"
                aria-label="Remove file"
              >
                <X size={16} />
              </button>
            )}
          </div>
        </div>
      </div>

      <input type="hidden" name="page" value="Career Page" />

      <motion.button
        type="submit"
        disabled={status === "sending"}
        whileHover={{ scale: status === "sending" ? 1 : 1.015 }}
        whileTap={{ scale: status === "sending" ? 1 : 0.98 }}
        className="relative bg-brand-primary text-white py-3.5 rounded-xl font-semibold text-sm hover:bg-brand-dark transition-colors w-full flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
      >
        <AnimatePresence mode="wait" initial={false}>
          {status === "sending" ? (
            <motion.span key="sending" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex items-center gap-2">
              <Loader2 size={18} className="animate-spin" /> Submitting...
            </motion.span>
          ) : (
            <motion.span key="send" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="flex items-center gap-2">
              Submit Application <Send size={16} />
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
            Application received! We&apos;ll review it and reach out if there&apos;s a fit.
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
