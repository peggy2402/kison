"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { uiDictionary } from "@/data/i18n";

export default function NotFound() {
  const { locale } = useLanguage();
  const t = uiDictionary[locale].notFound;

  return (
    <section className="flex min-h-[70vh] items-center justify-center bg-[#F7F8FC] px-6 py-24">
      <div className="max-w-lg text-center space-y-6">
        <span className="inline-block font-mono text-sm font-bold uppercase tracking-[0.22em] text-[#FE741F]">
          {t.eyebrow}
        </span>
        <h1 className="text-4xl font-extrabold tracking-tight text-[#111827] sm:text-5xl">
          {t.title}
        </h1>
        <p className="text-base leading-relaxed text-[#6B7280]">
          {t.description}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-md bg-[#2934BC] px-5 py-3 text-sm font-semibold text-white hover:bg-[#1f2899]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>{t.backHome}</span>
          </Link>
          <Link
            href="/projects"
            className="inline-flex items-center rounded-md border border-[#E5E7EB] bg-white px-5 py-3 text-sm font-semibold text-[#111827] hover:border-[#FE741F]"
          >
            {t.exploreProjects}
          </Link>
        </div>
      </div>
    </section>
  );
}
