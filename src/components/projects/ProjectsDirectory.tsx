"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Search, ArrowUpRight, X } from "lucide-react";
import {
  Project,
  ProjectCategory,
  projectCategories,
} from "@/data/projects";
import { ProjectPreviewFrame } from "@/components/ui/ProjectPreviewFrame";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { uiDictionary, projectViTranslations } from "@/data/i18n";
import { cn } from "@/lib/utils";

interface ProjectsDirectoryProps {
  projects: Project[];
}

export function ProjectsDirectory({ projects }: ProjectsDirectoryProps) {
  const { locale } = useLanguage();
  const t = uiDictionary[locale].projectsPage;

  const [selectedCategory, setSelectedCategory] = useState<
    ProjectCategory | "All"
  >("All");
  const [searchQuery, setSearchQuery] = useState("");

  const featuredLead = projects[0];
  const leadVi = featuredLead ? projectViTranslations[featuredLead.slug] : undefined;

  const filteredProjects = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return projects.filter((project) => {
      const matchesCategory =
        selectedCategory === "All" || project.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!query) return true;

      const viText = projectViTranslations[project.slug]?.shortSummary ?? "";

      return (
        project.title.toLowerCase().includes(query) ||
        project.shortSummary.toLowerCase().includes(query) ||
        viText.toLowerCase().includes(query) ||
        project.category.toLowerCase().includes(query) ||
        project.technologies.some((tech) => tech.toLowerCase().includes(query))
      );
    });
  }, [projects, selectedCategory, searchQuery]);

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

      <section className="bg-[#F7F8FC] py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 space-y-16">
          {/* Featured Spotlight */}
          {featuredLead && selectedCategory === "All" && !searchQuery && (
            <div className="rounded-xl border border-[#E5E7EB] bg-white p-6 sm:p-8 lg:p-10">
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-7">
                  <Link
                    href={`/projects/${featuredLead.slug}`}
                    className="block group"
                  >
                    <ProjectPreviewFrame
                      project={featuredLead}
                      variant="hero"
                      className="transition-transform duration-300 group-hover:scale-[1.01]"
                    />
                  </Link>
                </div>
                <div className="lg:col-span-5 space-y-5">
                  <div className="flex items-center gap-3">
                    <span className="rounded bg-[#FE741F]/10 px-2.5 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-[#FE741F]">
                      {t.featuredBadge}
                    </span>
                    <span className="font-mono text-xs text-[#6B7280]">
                      {featuredLead.category}
                    </span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#111827]">
                    {featuredLead.title}
                  </h2>
                  <p className="text-base leading-relaxed text-[#6B7280]">
                    {locale === "vi" && leadVi
                      ? leadVi.overview
                      : featuredLead.overview}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {featuredLead.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded bg-[#F7F8FC] px-2.5 py-1 font-mono text-xs text-[#111827]/80"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="pt-2">
                    <Link
                      href={`/projects/${featuredLead.slug}`}
                      className="inline-flex items-center gap-2 rounded-md bg-[#2934BC] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1f2899]"
                    >
                      <span>{t.readCaseStudy}</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Filter & Search Bar */}
          <div className="space-y-6">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div
                role="tablist"
                aria-label="Project categories"
                className="flex flex-wrap gap-2"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={selectedCategory === "All"}
                  onClick={() => setSelectedCategory("All")}
                  className={cn(
                    "rounded-md px-3.5 py-2 text-xs font-semibold transition-colors",
                    selectedCategory === "All"
                      ? "bg-[#2934BC] text-white"
                      : "bg-white border border-[#E5E7EB] text-[#111827] hover:border-[#2934BC]"
                  )}
                >
                  {t.allLabel(projects.length)}
                </button>
                {projectCategories.map((category) => (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={selectedCategory === category}
                    onClick={() => setSelectedCategory(category)}
                    className={cn(
                      "rounded-md px-3.5 py-2 text-xs font-semibold transition-colors",
                      selectedCategory === category
                        ? "bg-[#2934BC] text-white"
                        : "bg-white border border-[#E5E7EB] text-[#111827] hover:border-[#2934BC]"
                    )}
                  >
                    {category}
                  </button>
                ))}
              </div>

              <div className="relative w-full lg:w-80">
                <Search
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#6B7280]"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder={t.searchPlaceholder}
                  aria-label={t.searchPlaceholder}
                  className="w-full rounded-md border border-[#E5E7EB] bg-white py-2.5 pl-10 pr-9 text-sm text-[#111827] placeholder:text-[#6B7280] focus:border-[#2934BC] focus:outline-none focus:ring-2 focus:ring-[#2934BC]/15"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    aria-label="Clear search"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-[#6B7280] hover:text-[#111827]"
                  >
                    <X className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>

            {filteredProjects.length === 0 ? (
              <div className="rounded-xl border border-dashed border-[#E5E7EB] bg-white px-6 py-16 text-center space-y-4">
                <p className="text-lg font-semibold text-[#111827]">
                  {t.emptyTitle}
                </p>
                <p className="text-sm text-[#6B7280] max-w-md mx-auto">
                  {t.emptyDesc}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory("All");
                    setSearchQuery("");
                  }}
                  className="inline-flex items-center rounded-md bg-[#2934BC] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1f2899]"
                >
                  {t.resetFilters}
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
                {filteredProjects.map((project) => {
                  const viProj = projectViTranslations[project.slug];
                  const summary =
                    locale === "vi" && viProj
                      ? viProj.shortSummary
                      : project.shortSummary;

                  return (
                    <article
                      key={project.slug}
                      className="group flex flex-col justify-between rounded-xl border border-[#E5E7EB] bg-white p-5 transition-all duration-200 hover:border-[#2934BC]/40 hover:shadow-md"
                    >
                      <div className="space-y-4">
                        <Link
                          href={`/projects/${project.slug}`}
                          className="block overflow-hidden rounded-lg"
                        >
                          <ProjectPreviewFrame
                            project={project}
                            className="transition-transform duration-300 group-hover:scale-[1.015]"
                          />
                        </Link>

                        <div className="space-y-2">
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#FE741F]">
                              {project.category}
                            </span>
                            <span className="rounded bg-[#F7F8FC] px-2 py-0.5 font-mono text-[10px] text-[#6B7280]">
                              {project.status}
                            </span>
                          </div>

                          <h3 className="text-xl font-bold tracking-tight text-[#111827] group-hover:text-[#2934BC] transition-colors">
                            <Link href={`/projects/${project.slug}`}>
                              {project.title}
                            </Link>
                          </h3>

                          <p className="text-sm leading-relaxed text-[#6B7280]">
                            {summary}
                          </p>
                        </div>
                      </div>

                      <div className="mt-5 pt-4 border-t border-[#F7F8FC] flex items-center justify-between gap-3">
                        <div className="flex flex-wrap gap-1.5">
                          {project.technologies.slice(0, 2).map((tech) => (
                            <span
                              key={tech}
                              className="rounded bg-[#F7F8FC] px-2 py-0.5 font-mono text-[10px] font-medium text-[#111827]/75"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                        <Link
                          href={`/projects/${project.slug}`}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#2934BC] group-hover:text-[#FE741F] transition-colors shrink-0"
                        >
                          <span>{t.viewDetails}</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
