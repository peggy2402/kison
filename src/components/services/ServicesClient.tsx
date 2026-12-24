"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { services } from "@/data/services";
import { getProjectBySlug } from "@/data/projects";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ContactCTA } from "@/components/ui/ContactCTA";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { uiDictionary, serviceViTranslations } from "@/data/i18n";

export function ServicesClient() {
  const { locale } = useLanguage();
  const t = uiDictionary[locale].servicesPage;

  return (
    <>
      <section className="bg-white border-b border-[#E5E7EB] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <SectionHeading
            eyebrow={t.eyebrow}
            title={t.title}
            description={t.description}
          />
        </div>
      </section>

      <section className="bg-[#F7F8FC] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 space-y-12">
          {services.map((service) => {
            const vi = serviceViTranslations[service.id];
            const title = locale === "vi" && vi ? vi.title : service.title;
            const intro =
              locale === "vi" && vi ? vi.introduction : service.introduction;
            const problems =
              locale === "vi" && vi
                ? vi.businessProblems
                : service.businessProblems;
            const capabilities =
              locale === "vi" && vi
                ? vi.technicalCapabilities
                : service.technicalCapabilities;
            const process =
              locale === "vi" && vi ? vi.process : service.process;

            const relatedProjects = service.relatedProjectSlugs
              .map((slug) => getProjectBySlug(slug))
              .filter((p): p is NonNullable<typeof p> => Boolean(p));

            return (
              <article
                key={service.id}
                id={service.id}
                className="scroll-mt-24 rounded-xl border border-[#E5E7EB] bg-white p-8 lg:p-10 space-y-8"
              >
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                  <div className="lg:col-span-5 space-y-3">
                    <span className="font-mono text-xs font-semibold text-[#FE741F]">
                      {t.servicePrefix} {service.number}
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111827]">
                      {title}
                    </h2>
                    <p className="text-base leading-relaxed text-[#6B7280]">
                      {intro}
                    </p>
                  </div>

                  <div className="lg:col-span-7 grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div className="rounded-lg bg-[#F7F8FC] p-5 space-y-3">
                      <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#2934BC]">
                        {t.problemsTitle}
                      </h3>
                      <ul className="space-y-2.5">
                        {problems.map((problem) => (
                          <li
                            key={problem}
                            className="flex items-start gap-2 text-sm text-[#6B7280]"
                          >
                            <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#FE741F] shrink-0" />
                            <span>{problem}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="rounded-lg bg-[#F7F8FC] p-5 space-y-3">
                      <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-[#2934BC]">
                        {t.capabilitiesTitle}
                      </h3>
                      <ul className="space-y-2.5">
                        {capabilities.map((cap) => (
                          <li
                            key={cap}
                            className="flex items-start gap-2 text-sm text-[#111827]/85"
                          >
                            <Check
                              className="h-4 w-4 text-[#2934BC] shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                            <span>{cap}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="pt-6 border-t border-[#E5E7EB] grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
                  <div className="lg:col-span-7">
                    <span className="block font-mono text-[11px] font-semibold uppercase tracking-wider text-[#6B7280] mb-3">
                      {t.processTitle}
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {process.map((step, idx) => (
                        <span
                          key={step}
                          className="inline-flex items-center gap-2 rounded-md border border-[#E5E7EB] bg-[#F7F8FC] px-3 py-1.5 text-xs font-medium text-[#111827]"
                        >
                          <span className="font-mono text-[#FE741F]">
                            0{idx + 1}
                          </span>
                          <span>{step}</span>
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="lg:col-span-5 flex flex-wrap items-center gap-3 lg:justify-end">
                    {relatedProjects.length > 0 && (
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-[11px] uppercase tracking-wider text-[#6B7280]">
                          {t.relatedLabel}
                        </span>
                        {relatedProjects.map((proj) => (
                          <Link
                            key={proj.slug}
                            href={`/projects/${proj.slug}`}
                            className="inline-flex items-center gap-1 rounded-md border border-[#2934BC]/20 bg-[#2934BC]/5 px-2.5 py-1 text-xs font-semibold text-[#2934BC] hover:bg-[#2934BC] hover:text-white transition-colors"
                          >
                            <span>{proj.title}</span>
                            <ArrowUpRight
                              className="h-3 w-3"
                              aria-hidden="true"
                            />
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <ContactCTA />
    </>
  );
}
