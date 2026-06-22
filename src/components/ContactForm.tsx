"use client";

import { useState } from "react";
import { motion } from "motion/react";

const urgentServices = [
  "Removal & Storage (right now)",
  "Documentation Assistance",
  "Embalming",
  "Cremation Coordination",
  "Long-Distance Repatriation",
  "SADC Cross-Border Repatriation",
  "Other Urgent Need",
];

const generalServices = [
  "General Enquiry",
  "Pricing & Packages",
  "Pre-Planning a Funeral",
  "Repatriation Planning",
  "No-Policy Payment Plan",
  "Other",
];

type Kind = "urgent" | "general";

interface FormState {
  name: string;
  email: string;
  phone: string;
  service: string;
  location: string;
  message: string;
}

const emptyForm: FormState = { name: "", email: "", phone: "", service: "", location: "", message: "" };

export default function ContactForm({ initialKind }: { initialKind: Kind }) {
  const [kind, setKind] = useState<Kind>(initialKind);
  const [form, setForm] = useState<FormState>(emptyForm);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const services = kind === "urgent" ? urgentServices : generalServices;

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function switchKind(next: Kind) {
    setKind(next);
    setForm((prev) => ({ ...prev, service: "" }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("submitting");
    setErrorMsg("");

    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind, ...form }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => null);
        setErrorMsg(data?.error || "Something went wrong. Please call us directly.");
        setStatus("error");
        return;
      }

      setStatus("success");
    } catch {
      setErrorMsg("We could not reach our server. Please call us directly.");
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col items-center justify-center h-full py-16 text-center"
      >
        <div className="text-6xl mb-4">🕊️</div>
        <h3 className="font-serif text-2xl font-semibold text-deep mb-3">We Have Received Your Message</h3>
        <p className="text-ink/60 max-w-sm">
          {kind === "urgent"
            ? "Someone from our team will call you shortly. If this is critical, please also call our 24/7 line directly."
            : "Thank you for reaching out. We will respond within one business day."}
        </p>
        <button
          onClick={() => {
            setForm(emptyForm);
            setStatus("idle");
          }}
          className="mt-8 border-2 border-deep text-deep hover:bg-deep hover:text-cream font-semibold px-6 py-2.5 rounded-full transition-colors"
        >
          Send Another Message
        </button>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="flex gap-2 bg-deep/5 rounded-full p-1.5 w-full sm:w-fit">
        <button
          type="button"
          onClick={() => switchKind("urgent")}
          className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-colors duration-300 flex-1 sm:flex-none ${
            kind === "urgent" ? "bg-deep text-cream" : "text-deep/60 hover:text-deep"
          }`}
        >
          Need Help Now
        </button>
        <button
          type="button"
          onClick={() => switchKind("general")}
          className={`px-5 py-2.5 rounded-full text-sm font-semibold transition-colors duration-300 flex-1 sm:flex-none ${
            kind === "general" ? "bg-deep text-cream" : "text-deep/60 hover:text-deep"
          }`}
        >
          General / Plan Ahead
        </button>
      </div>

      <h2 className="font-serif text-2xl font-semibold text-deep">
        {kind === "urgent" ? "Tell Us What Has Happened" : "Tell Us How We Can Help"}
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-ink/70 mb-1.5">
            Full Name <span className="text-red-500">*</span>
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            value={form.name}
            onChange={handleChange}
            placeholder="Your name"
            className="w-full border border-deep/15 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-gold focus:border-transparent transition bg-white"
          />
        </div>
        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-ink/70 mb-1.5">
            Phone Number <span className="text-red-500">*</span>
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            value={form.phone}
            onChange={handleChange}
            placeholder="+27 00 000 0000"
            className="w-full border border-deep/15 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-gold focus:border-transparent transition bg-white"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-ink/70 mb-1.5">
            Email Address <span className="text-red-500">*</span>
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            value={form.email}
            onChange={handleChange}
            placeholder="you@example.com"
            className="w-full border border-deep/15 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-gold focus:border-transparent transition bg-white"
          />
        </div>
        <div>
          <label htmlFor="location" className="block text-sm font-medium text-ink/70 mb-1.5">
            Location / Destination
          </label>
          <input
            id="location"
            name="location"
            type="text"
            value={form.location}
            onChange={handleChange}
            placeholder="e.g. Khayelitsha, or Harare, Zimbabwe"
            className="w-full border border-deep/15 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-gold focus:border-transparent transition bg-white"
          />
        </div>
      </div>

      <div>
        <label htmlFor="service" className="block text-sm font-medium text-ink/70 mb-1.5">
          What Do You Need? <span className="text-red-500">*</span>
        </label>
        <select
          id="service"
          name="service"
          required
          value={form.service}
          onChange={handleChange}
          className="w-full border border-deep/15 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-gold focus:border-transparent transition bg-white"
        >
          <option value="">Select an option...</option>
          {services.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="message" className="block text-sm font-medium text-ink/70 mb-1.5">
          Tell Us More <span className="text-red-500">*</span>
        </label>
        <textarea
          id="message"
          name="message"
          required
          rows={5}
          value={form.message}
          onChange={handleChange}
          placeholder={
            kind === "urgent"
              ? "Briefly describe what has happened and where your loved one is now..."
              : "Tell us about your situation or what you'd like to plan..."
          }
          className="w-full border border-deep/15 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-gold focus:border-transparent transition resize-none bg-white"
        />
      </div>

      {status === "error" && (
        <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-4 py-3">{errorMsg}</p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="w-full bg-gold hover:bg-gold-light disabled:opacity-60 text-deep font-bold py-4 rounded-full transition-colors text-lg"
      >
        {status === "submitting" ? "Sending..." : kind === "urgent" ? "Send — We Will Call You" : "Send My Enquiry"}
      </button>
      <p className="text-center text-xs text-ink/40">
        {kind === "urgent"
          ? "For the fastest response, please also call our 24/7 helpline directly."
          : "We typically respond within one business day."}
      </p>
    </form>
  );
}
