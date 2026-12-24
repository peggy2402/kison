"use client";

import React, { useState } from "react";
import { Send, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { uiDictionary } from "@/data/i18n";

const projectTypesByLocale = {
  vi: [
    "Phát triển Website & Web App",
    "Ứng dụng Di động",
    "Phần mềm theo yêu cầu / SaaS",
    "Giải pháp AI & Tự động hóa",
    "Thiết kế UI/UX",
    "Chuyển đổi số",
    "Khác / Hợp tác",
  ],
  en: [
    "Web Development",
    "Mobile Application",
    "Custom Software / SaaS",
    "AI & Automation Solution",
    "UI/UX Design",
    "Digital Transformation",
    "Other / Partnership",
  ],
};

export function ContactForm() {
  const { locale } = useLanguage();
  const f = uiDictionary[locale].contactPage.form;
  const projectTypes = projectTypesByLocale[locale];

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [projectType, setProjectType] = useState(projectTypes[0]);
  const [message, setMessage] = useState("");

  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback("");

    if (name.trim().length < 2) {
      setStatus("error");
      setFeedback(f.errName);
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setStatus("error");
      setFeedback(f.errEmail);
      return;
    }

    if (message.trim().length < 10) {
      setStatus("error");
      setFeedback(f.errMessage);
      return;
    }

    setStatus("submitting");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          company: company.trim(),
          projectType,
          message: message.trim(),
          locale,
        }),
      });

      const data = (await response.json()) as { error?: string; message?: string };

      if (!response.ok) {
        setStatus("error");
        setFeedback(data.error ?? f.errNetwork);
        return;
      }

      setStatus("success");
      setFeedback(data.message ?? f.successTitle);
      setName("");
      setEmail("");
      setCompany("");
      setMessage("");
    } catch {
      setStatus("error");
      setFeedback(f.errNetwork);
    }
  };

  if (status === "success") {
    return (
      <div className="rounded-xl border border-[#2934BC]/25 bg-white p-8 sm:p-10 space-y-5">
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#2934BC]/10 text-[#2934BC]">
          <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
        </div>
        <h3 className="text-2xl font-bold text-[#111827]">{f.successTitle}</h3>
        <p className="text-base text-[#6B7280] leading-relaxed">{feedback}</p>
        <button
          type="button"
          onClick={() => {
            setStatus("idle");
            setFeedback("");
          }}
          className="inline-flex items-center rounded-md bg-[#2934BC] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#1f2899]"
        >
          {f.sendAnother}
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-xl border border-[#E5E7EB] bg-white p-8 sm:p-10 space-y-6"
    >
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div className="space-y-2">
          <label
            htmlFor="contact-name"
            className="block text-sm font-semibold text-[#111827]"
          >
            {f.name} <span className="text-[#FE741F]">*</span>
          </label>
          <input
            id="contact-name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={f.namePlaceholder}
            className="w-full rounded-md border border-[#E5E7EB] bg-[#F7F8FC] px-4 py-3 text-sm text-[#111827] placeholder:text-[#6B7280] focus:border-[#2934BC] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2934BC]/15"
          />
        </div>

        <div className="space-y-2">
          <label
            htmlFor="contact-email"
            className="block text-sm font-semibold text-[#111827]"
          >
            {f.email} <span className="text-[#FE741F]">*</span>
          </label>
          <input
            id="contact-email"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={f.emailPlaceholder}
            className="w-full rounded-md border border-[#E5E7EB] bg-[#F7F8FC] px-4 py-3 text-sm text-[#111827] placeholder:text-[#6B7280] focus:border-[#2934BC] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2934BC]/15"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div className="space-y-2">
          <label
            htmlFor="contact-company"
            className="block text-sm font-semibold text-[#111827]"
          >
            {f.company}{" "}
            <span className="text-xs font-normal text-[#6B7280]">
              {f.optional}
            </span>
          </label>
          <input
            id="contact-company"
            type="text"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder={f.companyPlaceholder}
            className="w-full rounded-md border border-[#E5E7EB] bg-[#F7F8FC] px-4 py-3 text-sm text-[#111827] placeholder:text-[#6B7280] focus:border-[#2934BC] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2934BC]/15"
          />
        </div>

        <div className="space-y-2">
          <label
            htmlFor="contact-type"
            className="block text-sm font-semibold text-[#111827]"
          >
            {f.projectType} <span className="text-[#FE741F]">*</span>
          </label>
          <select
            id="contact-type"
            value={projectType}
            onChange={(e) => setProjectType(e.target.value)}
            className="w-full rounded-md border border-[#E5E7EB] bg-[#F7F8FC] px-4 py-3 text-sm text-[#111827] focus:border-[#2934BC] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2934BC]/15"
          >
            {projectTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="space-y-2">
        <label
          htmlFor="contact-message"
          className="block text-sm font-semibold text-[#111827]"
        >
          {f.message} <span className="text-[#FE741F]">*</span>
        </label>
        <textarea
          id="contact-message"
          rows={5}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder={f.messagePlaceholder}
          className="w-full rounded-md border border-[#E5E7EB] bg-[#F7F8FC] px-4 py-3 text-sm text-[#111827] placeholder:text-[#6B7280] focus:border-[#2934BC] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#2934BC]/15"
        />
      </div>

      {status === "error" && feedback && (
        <div
          role="alert"
          className="flex items-center gap-2.5 rounded-md border border-[#FE741F]/40 bg-[#FE741F]/10 px-4 py-3 text-sm text-[#111827]"
        >
          <AlertCircle
            className="h-4 w-4 text-[#FE741F] shrink-0"
            aria-hidden="true"
          />
          <span>{feedback}</span>
        </div>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-md bg-[#FE741F] px-7 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#e56314] disabled:opacity-60"
      >
        {status === "submitting" ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            <span>{f.submitting}</span>
          </>
        ) : (
          <>
            <span>{f.submit}</span>
            <Send className="h-4 w-4" aria-hidden="true" />
          </>
        )}
      </button>
    </form>
  );
}
