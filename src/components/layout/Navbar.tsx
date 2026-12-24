"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight, Globe } from "lucide-react";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { uiDictionary } from "@/data/i18n";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();
  const { locale, toggleLocale } = useLanguage();
  const t = uiDictionary[locale].nav;

  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const navItems = [
    { label: t.home, href: "/" },
    { label: t.projects, href: "/projects" },
    { label: t.services, href: "/services" },
    { label: t.about, href: "/about" },
    { label: t.contact, href: "/contact" },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-colors duration-200 border-b",
        scrolled
          ? "bg-white/95 backdrop-blur-md border-[#E5E7EB]"
          : "bg-[#F7F8FC]/90 backdrop-blur-sm border-transparent"
      )}
    >
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-6 lg:px-8">
        <Link
          href="/"
          className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2934BC] rounded-md"
          aria-label="KISON SOFTWARE Home"
        >
          <BrandLogo variant="dark" />
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-8"
        >
          {navItems.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "relative py-1 text-sm font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2934BC] rounded",
                  active
                    ? "text-[#2934BC]"
                    : "text-[#111827]/75 hover:text-[#111827]"
                )}
              >
                {item.label}
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-0.5 h-0.5 bg-[#FE741F]"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Language Toggle + CTA */}
        <div className="hidden md:flex items-center gap-3">
          <button
            type="button"
            onClick={toggleLocale}
            aria-label="Switch language between Vietnamese and English"
            className="inline-flex items-center gap-1.5 rounded-md border border-[#E5E7EB] bg-white px-3 py-2 font-mono text-xs font-semibold text-[#111827] transition-colors hover:border-[#2934BC] hover:text-[#2934BC]"
          >
            <Globe className="h-3.5 w-3.5 text-[#2934BC]" aria-hidden="true" />
            <span>{locale === "vi" ? "VI" : "EN"}</span>
          </button>

          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-md bg-[#FE741F] px-4 py-2.5 text-sm font-semibold text-white transition-all duration-150 hover:bg-[#e56314] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2934BC]"
          >
            <span>{t.letsTalk}</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Mobile Controls */}
        <div className="flex md:hidden items-center gap-2">
          <button
            type="button"
            onClick={toggleLocale}
            aria-label="Switch language"
            className="inline-flex items-center gap-1 rounded-md border border-[#E5E7EB] bg-white px-2.5 py-1.5 font-mono text-xs font-semibold text-[#111827]"
          >
            <span>{locale === "vi" ? "VI" : "EN"}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex items-center justify-center rounded-md p-2 text-[#111827] hover:bg-black/5 focus-visible:outline-2 focus-visible:outline-[#2934BC]"
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
          >
            {mobileOpen ? (
              <X className="h-6 w-6" aria-hidden="true" />
            ) : (
              <Menu className="h-6 w-6" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="md:hidden border-t border-[#E5E7EB] bg-white px-6 py-6"
        >
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-4">
            {navItems.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex items-center justify-between py-2 text-base font-medium border-b border-[#F7F8FC]",
                    active ? "text-[#2934BC]" : "text-[#111827]"
                  )}
                >
                  <span>{item.label}</span>
                  {active && (
                    <span className="h-2 w-2 rounded-full bg-[#FE741F]" />
                  )}
                </Link>
              );
            })}
            <Link
              href="/contact"
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-md bg-[#FE741F] px-5 py-3 text-sm font-semibold text-white hover:bg-[#e56314]"
            >
              <span>{t.letsTalk}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
