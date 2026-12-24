"use client";

import React from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ContactCTA } from "@/components/ui/ContactCTA";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { uiDictionary } from "@/data/i18n";

export function AboutClient() {
  const { locale } = useLanguage();
  const t = uiDictionary[locale].aboutPage;

  return (
    <>
      <section className="bg-white border-b border-[#E5E7EB] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHeading
            eyebrow={t.eyebrow}
            title={t.headline}
            description={t.intro}
          />
        </div>
      </section>

      <section className="bg-[#F7F8FC] py-16 lg:py-24 border-b border-[#E5E7EB]">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 space-y-16">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#2934BC]">
                {t.storyLabel}
              </h2>
            </div>
            <div className="lg:col-span-8 space-y-5">
              {t.storyParagraphs.map((paragraph) => (
                <p
                  key={paragraph}
                  className="text-base sm:text-lg leading-relaxed text-[#111827]/85"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <div className="rounded-xl border border-[#E5E7EB] bg-white p-8 space-y-3">
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#FE741F]">
                {t.visionTitle}
              </span>
              <p className="text-lg font-medium leading-relaxed text-[#111827]">
                {t.visionText}
              </p>
            </div>

            <div className="rounded-xl border border-[#E5E7EB] bg-white p-8 space-y-3">
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#2934BC]">
                {t.missionTitle}
              </span>
              <p className="text-lg font-medium leading-relaxed text-[#111827]">
                {t.missionText}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 lg:py-24 border-b border-[#E5E7EB]">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 space-y-12">
          <SectionHeading eyebrow={t.valuesEyebrow} title={t.valuesTitle} />

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {t.values.map((val) => (
              <div
                key={val.number}
                className="rounded-xl border border-[#E5E7EB] bg-[#F7F8FC] p-6 space-y-3"
              >
                <span className="font-mono text-lg font-bold text-[#FE741F]">
                  {val.number}
                </span>
                <h3 className="text-lg font-bold text-[#111827]">
                  {val.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#6B7280]">
                  {val.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#111827] text-white py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 space-y-12">
          <SectionHeading
            eyebrow={t.philosophyEyebrow}
            title={t.philosophyTitle}
            theme="dark"
          />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {t.philosophyItems.map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-white/10 bg-white/[0.03] p-7 space-y-3"
              >
                <h3 className="text-lg font-bold text-[#FE741F]">
                  {item.label}
                </h3>
                <p className="text-sm leading-relaxed text-white/75">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ContactCTA />
    </>
  );
}
