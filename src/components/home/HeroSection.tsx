"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { ArrowRight, ArrowDown, Layers, Terminal, Cpu } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { uiDictionary } from "@/data/i18n";

export function HeroSection() {
  const { locale } = useLanguage();
  const h = uiDictionary[locale].hero;
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const cardY = useTransform(scrollYProgress, [0, 1], [0, 36]);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[#F7F8FC] bg-swiss-grid border-b border-[#E5E7EB]"
    >
      <div className="mx-auto max-w-7xl px-6 pt-20 pb-14 lg:px-8 lg:pt-28 lg:pb-16">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:items-center">
          {/* Left Editorial Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 space-y-7"
          >
            <div className="inline-flex items-center gap-2.5 rounded-full border border-[#2934BC]/20 bg-white px-3.5 py-1.5">
              <span className="h-2 w-2 rounded-full bg-[#FE741F]" />
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#2934BC]">
                {h.eyebrow}
              </span>
            </div>

            <h1 className="text-4xl font-extrabold tracking-tight text-[#111827] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.06]">
              {h.headlineLine1}
              <br />
              <span className="text-[#2934BC]">{h.headlineLine2}</span>
            </h1>

            <p className="max-w-xl text-base sm:text-lg leading-relaxed text-[#6B7280]">
              {h.description}
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/projects"
                className="group inline-flex items-center gap-2.5 rounded-md bg-[#2934BC] px-6 py-3.5 text-sm font-semibold text-white transition-all duration-150 hover:bg-[#1f2899] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2934BC]"
              >
                <span>{h.primaryCta}</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 rounded-md border border-[#111827]/15 bg-white px-6 py-3.5 text-sm font-semibold text-[#111827] transition-colors duration-150 hover:border-[#FE741F] hover:text-[#FE741F]"
              >
                <span>{h.secondaryCta}</span>
              </Link>
            </div>
          </motion.div>

          {/* Right Geometric Software Interface Composition */}
          <motion.div
            style={{ y: cardY }}
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative rounded-xl border border-[#E5E7EB] bg-[#111827] p-6 text-white shadow-xl">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div className="flex items-center gap-2">
                  <motion.span
                    animate={{ opacity: [1, 0.35, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="h-2.5 w-2.5 rounded-full bg-[#FE741F]"
                  />
                  <span className="font-mono text-xs uppercase tracking-widest text-white/70">
                    KS // ARCHITECTURE
                  </span>
                </div>
                <span className="rounded bg-[#2934BC] px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-white">
                  SYSTEMS
                </span>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3.5">
                <motion.div
                  whileHover={{ y: -3, borderColor: "rgba(41, 52, 188, 0.7)" }}
                  animate={{
                    borderColor: [
                      "rgba(255,255,255,0.1)",
                      "rgba(41,52,188,0.65)",
                      "rgba(255,255,255,0.1)",
                    ],
                  }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  className="rounded-lg border border-white/10 bg-white/[0.04] p-4 space-y-2.5"
                >
                  <motion.div
                    animate={{ y: [0, -2, 0] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                    className="flex h-8 w-8 items-center justify-center rounded bg-[#2934BC]/40 text-white"
                  >
                    <Layers className="h-4 w-4 text-[#FE741F]" aria-hidden="true" />
                  </motion.div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-white/50">
                    {h.cardProductLabel}
                  </p>
                  <p className="text-sm font-semibold text-white">
                    {h.cardProductTitle}
                  </p>
                </motion.div>

                <motion.div
                  whileHover={{ y: -3, borderColor: "rgba(254, 116, 31, 0.7)" }}
                  animate={{
                    borderColor: [
                      "rgba(255,255,255,0.1)",
                      "rgba(254,116,31,0.65)",
                      "rgba(255,255,255,0.1)",
                    ],
                  }}
                  transition={{
                    duration: 4,
                    delay: 2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className="rounded-lg border border-white/10 bg-white/[0.04] p-4 space-y-2.5"
                >
                  <motion.div
                    animate={{ scale: [1, 1.08, 1] }}
                    transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
                    className="flex h-8 w-8 items-center justify-center rounded bg-[#FE741F]/20 text-[#FE741F]"
                  >
                    <Cpu className="h-4 w-4" aria-hidden="true" />
                  </motion.div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-white/50">
                    {h.cardAiLabel}
                  </p>
                  <p className="text-sm font-semibold text-white">
                    {h.cardAiTitle}
                  </p>
                </motion.div>

                <div className="col-span-2 rounded-lg border border-[#2934BC]/50 bg-[#2934BC]/20 p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Terminal
                        className="h-4 w-4 text-[#FE741F]"
                        aria-hidden="true"
                      />
                      <span className="font-mono text-xs text-white/85">
                        kison.deploy(&quot;production&quot;)
                        <motion.span
                          animate={{ opacity: [1, 0, 1] }}
                          transition={{ duration: 1, repeat: Infinity }}
                          className="ml-1 inline-block h-3.5 w-1.5 align-middle bg-[#FE741F]"
                        />
                      </span>
                    </div>
                    <motion.span
                      animate={{ opacity: [1, 0.4, 1] }}
                      transition={{ duration: 1.8, repeat: Infinity }}
                      className="font-mono text-[10px] text-[#FE741F]"
                    >
                      READY
                    </motion.span>
                  </div>
                  <div className="mt-3 grid grid-cols-3 gap-2">
                    <div className="h-1.5 rounded bg-white/10 overflow-hidden">
                      <motion.div
                        animate={{ width: ["20%", "100%", "20%"] }}
                        transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
                        className="h-full rounded bg-[#FE741F]"
                      />
                    </div>
                    <div className="h-1.5 rounded bg-white/10 overflow-hidden">
                      <motion.div
                        animate={{ width: ["15%", "100%", "15%"] }}
                        transition={{
                          duration: 3.2,
                          delay: 0.45,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                        className="h-full rounded bg-[#2934BC]"
                      />
                    </div>
                    <div className="h-1.5 rounded bg-white/10 overflow-hidden">
                      <motion.div
                        animate={{ width: ["10%", "85%", "10%"] }}
                        transition={{
                          duration: 3.2,
                          delay: 0.9,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                        className="h-full rounded bg-white/45"
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div
                aria-hidden="true"
                className="mt-5 flex items-center justify-between border-t border-white/10 pt-4 font-mono text-[11px] text-white/50"
              >
                <span>KISON SOFTWARE</span>
                <span>ENGINEERING &times; DESIGN</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Scroll Cue */}
        <div className="mt-14 flex items-center justify-center lg:justify-start">
          <a
            href="#intro-section"
            className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[#6B7280] transition-colors hover:text-[#2934BC]"
          >
            <span>
              {locale === "vi" ? "Cuộn để khám phá" : "Scroll to explore"}
            </span>
            <motion.span
              animate={{ y: [0, 4, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            >
              <ArrowDown className="h-3.5 w-3.5 text-[#FE741F]" aria-hidden="true" />
            </motion.span>
          </a>
        </div>
      </div>
    </section>
  );
}
