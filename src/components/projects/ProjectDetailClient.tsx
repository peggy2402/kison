"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
} from "lucide-react";
import { Project } from "@/data/projects";
import { ProjectPreviewFrame } from "@/components/ui/ProjectPreviewFrame";
import { ContactCTA } from "@/components/ui/ContactCTA";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { uiDictionary, projectViTranslations } from "@/data/i18n";

interface ProjectDetailClientProps {
  project: Project;
  related: Project[];
}

export function ProjectDetailClient({
  project,
  related,
}: ProjectDetailClientProps) {
  const { locale } = useLanguage();
  const t = uiDictionary[locale].projectDetail;
  const vi = projectViTranslations[project.slug];

  const shortSummary =
    locale === "vi" && vi ? vi.shortSummary : project.shortSummary;
  const overview = locale === "vi" && vi ? vi.overview : project.overview;
  const challenge = locale === "vi" && vi ? vi.challenge : project.challenge;
  const solution = locale === "vi" && vi ? vi.solution : project.solution;
  const keyFeatures =
    locale === "vi" && vi ? vi.keyFeatures : project.keyFeatures;
  const outcomeSummary =
    locale === "vi" && vi ? vi.outcomeSummary : project.outcome.summary;

  return (
    <>
      {/* 1. Project Hero */}
      <section className="bg-white border-b border-[#E5E7EB] py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 space-y-10">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#6B7280] hover:text-[#2934BC] transition-colors"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>{t.backToProjects}</span>
          </Link>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8 space-y-4">
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded bg-[#FE741F]/10 px-2.5 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-[#FE741F]">
                  {project.category}
                </span>
                <span className="font-mono text-xs text-[#6B7280]">
                  {project.status} &bull; {project.year}
                </span>
              </div>
              <h1 className="text-3xl font-extrabold tracking-tight text-[#111827] sm:text-5xl">
                {project.title}
              </h1>
              <p className="text-lg leading-relaxed text-[#6B7280] max-w-2xl">
                {shortSummary}
              </p>
            </div>

            <div className="lg:col-span-4 flex lg:justify-end">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md bg-[#2934BC] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1f2899]"
                >
                  <span>{t.visitLive}</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>

          <ProjectPreviewFrame project={project} variant="hero" />
        </div>
      </section>

      {/* 2. Project Overview + 3. Challenge + 4. Solution (with Sticky Preview Anchor) */}
      <section className="bg-[#F7F8FC] py-16 lg:py-24 border-b border-[#E5E7EB]">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
            {/* Sticky Visual Anchor Column */}
            <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-5">
              <ProjectPreviewFrame project={project} />
              <div className="rounded-xl border border-[#E5E7EB] bg-white p-5 space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-mono uppercase tracking-wider text-[#6B7280]">
                    {project.category}
                  </span>
                  <span className="font-mono font-semibold text-[#FE741F]">
                    {project.year}
                  </span>
                </div>
                {project.client && (
                  <div className="pt-2 border-t border-[#F7F8FC]">
                    <span className="block font-mono text-[10px] uppercase tracking-wider text-[#6B7280]">
                      {t.clientLabel}
                    </span>
                    <span className="mt-0.5 block text-sm font-semibold text-[#111827]">
                      {project.client}
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Narrative Column */}
            <div className="lg:col-span-7 space-y-10">
              <div className="space-y-4">
                <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#2934BC]">
                  {t.overviewLabel}
                </h2>
                <p className="text-lg leading-relaxed text-[#111827]">
                  {overview}
                </p>
              </div>

              <div className="rounded-xl border border-[#E5E7EB] bg-white p-8 space-y-3">
                <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#FE741F]">
                  {t.challengeLabel}
                </span>
                <h3 className="text-xl font-bold text-[#111827]">
                  {t.challengeTitle}
                </h3>
                <p className="text-base leading-relaxed text-[#6B7280]">
                  {challenge}
                </p>
              </div>

              <div className="rounded-xl border border-[#E5E7EB] bg-white p-8 space-y-3">
                <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#2934BC]">
                  {t.solutionLabel}
                </span>
                <h3 className="text-xl font-bold text-[#111827]">
                  {t.solutionTitle}
                </h3>
                <p className="text-base leading-relaxed text-[#6B7280]">
                  {solution}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Key Features & 6. Technology Stack */}
      <section className="bg-white py-16 lg:py-24 border-b border-[#E5E7EB]">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-6">
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#2934BC]">
                {t.featuresLabel}
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111827]">
                {t.featuresTitle}
              </h2>
              <ul className="space-y-4">
                {keyFeatures.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <CheckCircle2
                      className="h-5 w-5 text-[#FE741F] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span className="text-base text-[#111827]/85 leading-relaxed">
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5 space-y-6">
              <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#FE741F]">
                {t.stackLabel}
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111827]">
                {t.stackTitle}
              </h2>
              <div className="flex flex-wrap gap-2.5">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-[#E5E7EB] bg-[#F7F8FC] px-3.5 py-2 font-mono text-xs font-semibold text-[#111827]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Interface Gallery & 8. Development Process */}
      <section className="bg-[#F7F8FC] py-16 lg:py-24 border-b border-[#E5E7EB]">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 space-y-16">
          <div className="space-y-6">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#2934BC]">
              {t.galleryLabel}
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111827]">
              {t.galleryTitle}
            </h2>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {project.galleryCaptions.map((caption, idx) => (
                <div
                  key={caption}
                  className="rounded-xl border border-[#E5E7EB] bg-white p-4 space-y-3"
                >
                  <ProjectPreviewFrame project={project} />
                  <p className="font-mono text-xs text-[#6B7280]">
                    0{idx + 1} — {caption}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#FE741F]">
              {t.processLabel}
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111827]">
              {t.processTitle}
            </h2>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {project.processSteps.map((step, idx) => (
                <div
                  key={step.phase}
                  className="rounded-xl border border-[#E5E7EB] bg-white p-6 space-y-2"
                >
                  <span className="font-mono text-xs font-semibold text-[#2934BC]">
                    {t.stepPrefix} 0{idx + 1}
                  </span>
                  <h3 className="text-lg font-bold text-[#111827]">
                    {step.phase}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#6B7280]">
                    {step.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 9. Project Outcome */}
      <section className="bg-white py-16 lg:py-20 border-b border-[#E5E7EB]">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="rounded-xl border border-[#2934BC]/20 bg-[#F7F8FC] p-8 sm:p-10 space-y-5">
            <span className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#2934BC]">
              {t.outcomeLabel}
            </span>
            <h2 className="text-2xl font-bold text-[#111827]">
              {t.outcomeTitle}
            </h2>
            <p className="text-base sm:text-lg leading-relaxed text-[#111827]/85 max-w-3xl">
              {outcomeSummary}
            </p>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 pt-2">
              {project.outcome.placeholderMetrics.map((metric) => (
                <div
                  key={metric}
                  className="rounded-md border border-dashed border-[#6B7280]/40 bg-white px-4 py-3 font-mono text-xs text-[#6B7280]"
                >
                  {metric}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 10. Related Projects */}
      <section className="bg-[#F7F8FC] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 space-y-10">
          <div className="flex items-center justify-between">
            <h2 className="text-2xl font-bold tracking-tight text-[#111827]">
              {t.relatedTitle}
            </h2>
            <Link
              href="/projects"
              className="text-sm font-semibold text-[#2934BC] hover:text-[#FE741F]"
            >
              {t.viewAll}
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {related.map((item) => {
              const itemVi = projectViTranslations[item.slug];
              return (
                <Link
                  key={item.slug}
                  href={`/projects/${item.slug}`}
                  className="group rounded-xl border border-[#E5E7EB] bg-white p-5 transition-all hover:border-[#2934BC]/40 hover:shadow-md flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-3">
                    <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#FE741F]">
                      {item.category}
                    </span>
                    <h3 className="text-lg font-bold text-[#111827] group-hover:text-[#2934BC]">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#6B7280] line-clamp-2">
                      {locale === "vi" && itemVi
                        ? itemVi.shortSummary
                        : item.shortSummary}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#2934BC]">
                    <span>{t.viewCaseStudy}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <ContactCTA />
    </>
  );
}
