"use client";

import React from "react";
import { homeContent } from "@/data/content";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FadeIn } from "@/components/ui/MotionPrimitives";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { uiDictionary } from "@/data/i18n";

export function ApproachAndStackSection() {
  const { locale } = useLanguage();
  const approach = uiDictionary[locale].approach;
  const techStackText = uiDictionary[locale].techStack;
  const { techStack } = homeContent;

  return (
    <>
      {/* Section 6: Our Approach */}
      <section className="bg-[#111827] text-white py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHeading
            eyebrow={approach.eyebrow}
            title={approach.title}
            description={approach.description}
            theme="dark"
            className="mb-16"
          />

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-5">
            {approach.steps.map((step, index) => (
              <FadeIn key={step.number} delay={index * 0.08}>
                <div className="group relative flex h-full flex-col justify-between rounded-xl border border-white/10 bg-white/[0.03] p-6 transition-all duration-200 hover:-translate-y-1 hover:border-[#FE741F]/70 hover:bg-white/[0.05]">
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <span className="font-mono text-2xl font-bold text-[#FE741F]">
                        {step.number}
                      </span>
                      <span
                        aria-hidden="true"
                        className="h-px flex-1 ml-4 bg-white/15 transition-colors group-hover:bg-[#FE741F]/50"
                      />
                    </div>
                    <h3 className="text-lg font-bold tracking-tight text-white mb-2.5">
                      {step.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-white/65">
                      {step.description}
                    </p>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* Section 7: Technology Stack */}
      <section className="bg-white py-20 lg:py-28 border-b border-[#E5E7EB]">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHeading
            eyebrow={techStackText.eyebrow}
            title={techStackText.title}
            description={techStackText.description}
            className="mb-14"
          />

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {techStack.categories.map((category, index) => (
              <FadeIn key={category.name} delay={index * 0.04}>
                <div className="h-full rounded-xl border border-[#E5E7EB] bg-[#F7F8FC] p-6">
                  <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#2934BC] mb-4">
                    {category.name}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {category.items.map((item) => (
                      <span
                        key={item}
                        className="inline-flex items-center rounded-md border border-[#E5E7EB] bg-white px-3 py-1.5 text-sm font-medium text-[#111827]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
