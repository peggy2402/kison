"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { uiDictionary } from "@/data/i18n";

export function ContactCTA() {
  const { locale } = useLanguage();
  const { eyebrow, headlineLine1, headlineLine2, description, buttonText } =
    uiDictionary[locale].cta;

  return (
    <section className="relative overflow-hidden bg-[#2934BC] text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-swiss-grid-dark"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#FE741F]/20 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-6 py-20 lg:px-8 lg:py-28">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8 space-y-5">
            <div className="inline-flex items-center gap-2 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#FE741F]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#FE741F]" />
              <span>{eyebrow}</span>
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl leading-[1.06]">
              {headlineLine1}
              <br />
              <span className="text-[#FE741F]">{headlineLine2}</span>
            </h2>
            <p className="max-w-xl text-base sm:text-lg text-white/80 leading-relaxed">
              {description}
            </p>
          </div>

          <div className="lg:col-span-4 flex lg:justify-end">
            <Link
              href="/contact"
              className="group inline-flex items-center gap-3 rounded-md bg-[#FE741F] px-7 py-4 text-base font-semibold text-white transition-all duration-150 hover:bg-[#e56314] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span>{buttonText}</span>
              <ArrowRight
                className="h-5 w-5 transition-transform duration-150 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
