"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { projects } from "@/data/projects";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ProjectPreviewFrame } from "@/components/ui/ProjectPreviewFrame";
import { FadeIn } from "@/components/ui/MotionPrimitives";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { uiDictionary, projectViTranslations } from "@/data/i18n";

export function FeaturedProjectsSection() {
  const { locale } = useLanguage();
  const t = uiDictionary[locale].featured;
  const featured = projects.filter((p) => p.featured).slice(0, 4);

  return (
    <section className="bg-[#F7F8FC] py-20 lg:py-28 border-b border-[#E5E7EB]">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between mb-14">
          <SectionHeading
            eyebrow={t.eyebrow}
            title={t.title}
            description={t.description}
          />
          <Link
            href="/projects"
            className="group inline-flex items-center gap-2 text-sm font-semibold text-[#2934BC] hover:text-[#FE741F] transition-colors shrink-0"
          >
            <span>{t.viewAll(projects.length)}</span>
            <ArrowRight
              className="h-4 w-4 transition-transform group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {featured.map((project, index) => {
            const isLarge = index === 0 || index === 3;
            const summary =
              locale === "vi"
                ? (projectViTranslations[project.slug]?.shortSummary ??
                  project.shortSummary)
                : project.shortSummary;

            return (
              <FadeIn
                key={project.slug}
                delay={index * 0.06}
                className={isLarge ? "lg:col-span-7" : "lg:col-span-5"}
              >
                <article className="group flex h-full flex-col rounded-xl border border-[#E5E7EB] bg-white p-6 transition-all duration-200 hover:border-[#2934BC]/40 hover:shadow-lg">
                  <div className="space-y-5 flex-1">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="block overflow-hidden rounded-lg"
                    >
                      <ProjectPreviewFrame
                        project={project}
                        className="lg:aspect-auto lg:h-[290px] transition-transform duration-300 group-hover:scale-[1.015]"
                      />
                    </Link>

                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-xs font-semibold uppercase tracking-wider text-[#FE741F]">
                          {project.category}
                        </span>
                        <span className="font-mono text-xs text-[#6B7280]">
                          {project.year}
                        </span>
                      </div>

                      <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-[#111827] group-hover:text-[#2934BC] transition-colors">
                        <Link href={`/projects/${project.slug}`}>
                          {project.title}
                        </Link>
                      </h3>

                      <p className="text-sm sm:text-base leading-relaxed text-[#6B7280]">
                        {summary}
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 pt-5 border-t border-[#F7F8FC] flex flex-wrap items-center justify-between gap-4">
                    <div className="flex flex-wrap gap-1.5">
                      {project.technologies.slice(0, 3).map((tech) => (
                        <span
                          key={tech}
                          className="rounded bg-[#F7F8FC] px-2.5 py-1 font-mono text-[11px] font-medium text-[#111827]/80"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <Link
                      href={`/projects/${project.slug}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2934BC] group-hover:text-[#FE741F] transition-colors"
                    >
                      <span>{t.viewProject}</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </article>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
