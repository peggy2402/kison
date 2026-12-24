"use client";

import React from "react";
import Link from "next/link";
import { Mail, Phone, MapPin, ArrowUpRight } from "lucide-react";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { siteConfig } from "@/config/site";
import { services } from "@/data/services";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { uiDictionary, serviceViTranslations } from "@/data/i18n";

export function Footer() {
  const { locale } = useLanguage();
  const t = uiDictionary[locale];
  const currentYear = new Date().getFullYear();

  const navItems = [
    { label: t.nav.home, href: "/" },
    { label: t.nav.projects, href: "/projects" },
    { label: t.nav.services, href: "/services" },
    { label: t.nav.about, href: "/about" },
    { label: t.nav.contact, href: "/contact" },
  ];

  return (
    <footer className="bg-[#111827] text-white border-t border-white/10">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-6">
            <Link href="/" aria-label="KISON SOFTWARE Home">
              <BrandLogo variant="light" />
            </Link>
            <p className="text-sm leading-relaxed text-white/70 max-w-sm">
              {t.footer.description}
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href={siteConfig.social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md border border-white/15 px-3 py-1.5 text-xs font-medium text-white/85 transition-colors hover:border-[#FE741F] hover:text-white"
              >
                <span>Facebook</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <a
                href={siteConfig.social.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-md border border-white/15 px-3 py-1.5 text-xs font-medium text-white/85 transition-colors hover:border-[#FE741F] hover:text-white"
              >
                <span>YouTube</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="lg:col-span-2 space-y-4">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-widest text-[#FE741F]">
              {t.footer.navigationTitle}
            </h3>
            <ul className="space-y-3 text-sm">
              {navItems.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-white/70 transition-colors hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Column */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-widest text-[#FE741F]">
              {t.footer.servicesTitle}
            </h3>
            <ul className="space-y-3 text-sm">
              {services.map((service) => (
                <li key={service.id}>
                  <Link
                    href={`/services#${service.id}`}
                    className="text-white/70 transition-colors hover:text-white"
                  >
                    {locale === "vi"
                      ? (serviceViTranslations[service.id]?.title ?? service.title)
                      : service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-3 space-y-4">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-widest text-[#FE741F]">
              {t.footer.contactTitle}
            </h3>
            <ul className="space-y-3.5 text-sm text-white/75">
              <li className="flex items-start gap-2.5">
                <Mail
                  className="h-4 w-4 text-[#FE741F] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div className="flex flex-col gap-1">
                  <a
                    href={`mailto:${siteConfig.contact.primaryEmail}`}
                    className="hover:text-white transition-colors"
                  >
                    {siteConfig.contact.primaryEmail}
                  </a>
                  <a
                    href={`mailto:${siteConfig.contact.secondaryEmail}`}
                    className="text-xs text-white/55 hover:text-white transition-colors break-all"
                  >
                    {siteConfig.contact.secondaryEmail}
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone
                  className="h-4 w-4 text-[#FE741F] shrink-0"
                  aria-hidden="true"
                />
                <a
                  href={`tel:${siteConfig.contact.phone}`}
                  className="hover:text-white transition-colors"
                >
                  {siteConfig.contact.phone}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin
                  className="h-4 w-4 text-[#FE741F] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>{siteConfig.contact.addressLocal}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-white/10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between text-xs text-white/50">
          <p>
            &copy; {currentYear} {siteConfig.name}. {t.footer.rights}
          </p>
          <p className="font-mono tracking-wide">{t.footer.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
