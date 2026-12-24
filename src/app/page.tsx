"use client";

import React from "react";
import { HeroSection } from "@/components/home/HeroSection";
import { FeaturedProjectsSection } from "@/components/home/FeaturedProjectsSection";
import { CapabilitiesSection } from "@/components/home/CapabilitiesSection";
import { ApproachAndStackSection } from "@/components/home/ApproachAndStackSection";
import { ContactCTA } from "@/components/ui/ContactCTA";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { uiDictionary } from "@/data/i18n";

export default function HomePage() {
  const { locale } = useLanguage();
  const intro = uiDictionary[locale].intro;

  return (
    <>
      <HeroSection />

      {/* Section 3: Introduction */}
      <section
        id="intro-section"
        className="scroll-mt-20 bg-white py-20 lg:py-24 border-b border-[#E5E7EB]"
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <SectionHeading eyebrow={intro.eyebrow} title={intro.heading} />
            </div>

            <div className="lg:col-span-7 space-y-10">
              <p className="text-lg leading-relaxed text-[#6B7280]">
                {intro.body}
              </p>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-3 pt-2">
                {intro.pillars.map((pillar) => (
                  <div
                    key={pillar.code}
                    className="border-t-2 border-[#2934BC] pt-4 space-y-2"
                  >
                    <span className="font-mono text-xs font-semibold text-[#FE741F]">
                      {pillar.code}
                    </span>
                    <h3 className="text-base font-bold text-[#111827]">
                      {pillar.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#6B7280]">
                      {pillar.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <FeaturedProjectsSection />
      <CapabilitiesSection />
      <ApproachAndStackSection />
      <ContactCTA />
    </>
  );
}
