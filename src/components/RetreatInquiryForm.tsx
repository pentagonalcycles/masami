"use client";

import { useState } from "react";
import { Send } from "lucide-react";

export function RetreatInquiryForm() {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    try {
      const response = await fetch("/api/retreat-inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!response.ok) throw new Error("Failed to send");
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="bg-cream rounded-2xl p-8 md:p-12 shadow-sm text-center">
        <div className="text-gold text-5xl mb-4">&#10003;</div>
        <h3 className="font-heading text-2xl text-charcoal mb-2">
          Interest Registered
        </h3>
        <p className="text-text-light">
          Thank you for your interest in our sacred journeys. Masami Isis will be in
          touch as soon as retreat details are confirmed.
        </p>
      </div>
    );
  }

  if (status === "error") {
    return (
      <div className="bg-cream rounded-2xl p-8 md:p-12 shadow-sm text-center">
        <div className="text-red-500 text-5xl mb-4">&#10007;</div>
        <h3 className="font-heading text-2xl text-charcoal mb-2">
          Something Went Wrong
        </h3>
        <p className="text-text-light mb-6">
          We couldn&apos;t register your interest. Please try again later or email us directly.
        </p>
        <button
          onClick={() => setStatus("idle")}
          className="btn-secondary"
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-cream rounded-2xl p-6 md:p-10 shadow-sm space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-sm text-text-light mb-1.5">
            First Name *
          </label>
          <input
            type="text"
            name="firstName"
            value={form.firstName}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 rounded-xl border border-cream-dark bg-white text-text placeholder:text-text-muted focus:outline-none focus:border-gold transition-colors"
          />
        </div>
        <div>
          <label className="block text-sm text-text-light mb-1.5">
            Last Name *
          </label>
          <input
            type="text"
            name="lastName"
            value={form.lastName}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 rounded-xl border border-cream-dark bg-white text-text placeholder:text-text-muted focus:outline-none focus:border-gold transition-colors"
          />
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div>
          <label className="block text-sm text-text-light mb-1.5">Email *</label>
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 rounded-xl border border-cream-dark bg-white text-text placeholder:text-text-muted focus:outline-none focus:border-gold transition-colors"
          />
        </div>
        <div>
          <label className="block text-sm text-text-light mb-1.5">Phone</label>
          <input
            type="tel"
            name="phone"
            value={form.phone}
            onChange={handleChange}
            className="w-full px-4 py-3 rounded-xl border border-cream-dark bg-white text-text placeholder:text-text-muted focus:outline-none focus:border-gold transition-colors"
          />
        </div>
      </div>
      <div>
        <label className="block text-sm text-text-light mb-1.5">
          Anything else you&apos;d like us to know?
        </label>
        <textarea
          name="message"
          value={form.message}
          onChange={handleChange}
          rows={4}
          className="w-full px-4 py-3 rounded-xl border border-cream-dark bg-white text-text placeholder:text-text-muted focus:outline-none focus:border-gold transition-colors resize-none"
          placeholder="Preferred dates, locations, dietary needs, or any questions..."
        />
      </div>
      <button
        type="submit"
        disabled={status === "loading"}
        className="btn-primary flex items-center gap-2"
      >
        <Send size={16} />
        {status === "loading" ? "Submitting..." : "Register Interest"}
      </button>
    </form>
  );
}
