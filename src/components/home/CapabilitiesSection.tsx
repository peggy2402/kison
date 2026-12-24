"use client";

import React from "react";
import Link from "next/link";
import {
  Globe,
  Smartphone,
  Code2,
  Cpu,
  Layers,
  Workflow,
  ArrowUpRight,
} from "lucide-react";
import { services, ServiceItem } from "@/data/services";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { FadeIn } from "@/components/ui/MotionPrimitives";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { uiDictionary, serviceViTranslations } from "@/data/i18n";

const iconMap: Record<ServiceItem["iconName"], React.ElementType> = {
  Globe,
  Smartphone,
  Code2,
  Cpu,
  Layers,
  Workflow,
};

export function CapabilitiesSection() {
  const { locale } = useLanguage();
  const t = uiDictionary[locale].capabilities;

  return (
    <section className="bg-white py-20 lg:py-28 border-b border-[#E5E7EB]">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between mb-14">
          <SectionHeading
            eyebrow={t.eyebrow}
            title={t.title}
            description={t.description}
          />
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#2934BC] hover:text-[#FE741F] transition-colors shrink-0"
          >
            <span>{t.exploreServices}</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-px bg-[#E5E7EB] border border-[#E5E7EB] md:grid-cols-2 lg:grid-cols-3 rounded-xl overflow-hidden">
          {services.map((service, index) => {
            const Icon = iconMap[service.iconName];
            const viService = serviceViTranslations[service.id];
            const title =
              locale === "vi" && viService ? viService.title : service.title;
            const desc =
              locale === "vi" && viService
                ? viService.shortDescription
                : service.shortDescription;

            return (
              <FadeIn key={service.id} delay={index * 0.04}>
                <div className="group flex h-full flex-col justify-between bg-white p-8 transition-colors duration-200 hover:bg-[#F7F8FC]">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-semibold text-[#FE741F]">
                        {service.number}
                      </span>
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#E5E7EB] bg-[#F7F8FC] text-[#2934BC] group-hover:border-[#2934BC]/30 group-hover:bg-[#2934BC] group-hover:text-white transition-colors">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </div>
                    </div>

                    <h3 className="text-xl font-bold tracking-tight text-[#111827]">
                      {title}
                    </h3>

                    <p className="text-sm leading-relaxed text-[#6B7280]">
                      {desc}
                    </p>
                  </div>

                  <div className="mt-6 pt-4">
                    <Link
                      href={`/services#${service.id}`}
                      className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold uppercase tracking-wider text-[#2934BC] group-hover:text-[#FE741F] transition-colors"
                    >
                      <span>{t.serviceDetails}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
