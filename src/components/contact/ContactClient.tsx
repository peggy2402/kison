"use client";

import React from "react";
import { Mail, Phone, MapPin, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ContactForm } from "@/components/contact/ContactForm";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { uiDictionary } from "@/data/i18n";

export function ContactClient() {
  const { locale } = useLanguage();
  const t = uiDictionary[locale].contactPage;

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
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4 space-y-6">
              <div className="rounded-xl border border-[#E5E7EB] bg-white p-8 space-y-6">
                <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#2934BC]">
                  {t.directChannels}
                </h2>

                <div className="space-y-5 text-sm">
                  <div className="flex items-start gap-3">
                    <Mail
                      className="h-5 w-5 text-[#FE741F] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div className="space-y-1">
                      <span className="block font-semibold text-[#111827]">
                        {t.emailLabel}
                      </span>
                      <a
                        href={`mailto:${siteConfig.contact.primaryEmail}`}
                        className="block text-[#2934BC] hover:underline"
                      >
                        {siteConfig.contact.primaryEmail}
                      </a>
                      <a
                        href={`mailto:${siteConfig.contact.secondaryEmail}`}
                        className="block text-xs text-[#6B7280] hover:text-[#111827] break-all"
                      >
                        {siteConfig.contact.secondaryEmail}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone
                      className="h-5 w-5 text-[#FE741F] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div className="space-y-1">
                      <span className="block font-semibold text-[#111827]">
                        {t.phoneLabel}
                      </span>
                      <a
                        href={`tel:${siteConfig.contact.phone}`}
                        className="block text-[#6B7280] hover:text-[#111827]"
                      >
                        {siteConfig.contact.phone}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MapPin
                      className="h-5 w-5 text-[#FE741F] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div className="space-y-1">
                      <span className="block font-semibold text-[#111827]">
                        {t.addressLabel}
                      </span>
                      <p className="text-[#6B7280]">
                        {siteConfig.contact.addressLocal}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="pt-5 border-t border-[#E5E7EB] space-y-3">
                  <span className="block font-mono text-xs font-semibold uppercase tracking-wider text-[#6B7280]">
                    {t.socialLabel}
                  </span>
                  <div className="flex flex-wrap gap-2.5">
                    <a
                      href={siteConfig.social.facebook}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-md border border-[#E5E7EB] bg-[#F7F8FC] px-3 py-1.5 text-xs font-semibold text-[#111827] hover:border-[#2934BC] hover:text-[#2934BC]"
                    >
                      <span>Facebook</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                    <a
                      href={siteConfig.social.youtube}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-md border border-[#E5E7EB] bg-[#F7F8FC] px-3 py-1.5 text-xs font-semibold text-[#111827] hover:border-[#FE741F] hover:text-[#FE741F]"
                    >
                      <span>YouTube</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-8">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
