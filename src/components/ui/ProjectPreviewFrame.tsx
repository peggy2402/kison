"use client";

import React from "react";
import { motion } from "framer-motion";
import { Project } from "@/data/projects";
import { cn } from "@/lib/utils";

interface ProjectPreviewFrameProps {
  project: Project;
  variant?: "card" | "hero";
  className?: string;
}

/**
 * Animated software-interface preview frame for KISON SOFTWARE projects.
 * Features purposeful, subtle motion on charts, progress pipelines, and status indicators.
 */
export function ProjectPreviewFrame({
  project,
  variant = "card",
  className,
}: ProjectPreviewFrameProps) {
  const isBlue = project.accentColor === "blue";

  return (
    <div
      className={cn(
        "relative overflow-hidden border border-[#E5E7EB] bg-[#111827] text-white select-none",
        variant === "hero" ? "aspect-[16/9] rounded-xl" : "aspect-[16/10] rounded-lg",
        className
      )}
    >
      {/* Background Swiss Grid */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-swiss-grid-dark opacity-70"
      />

      {/* Subtle Breathing Brand Accent Glow */}
      <motion.div
        aria-hidden="true"
        animate={{ opacity: [0.25, 0.45, 0.25], scale: [1, 1.08, 1] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className={cn(
          "absolute -right-12 -top-12 h-48 w-48 rounded-full blur-3xl",
          isBlue ? "bg-[#2934BC]" : "bg-[#FE741F]"
        )}
      />

      {/* Window Chrome */}
      <div className="relative z-10 flex items-center justify-between border-b border-white/10 bg-white/[0.03] px-4 py-2.5">
        <div className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-white/25" />
          <span className="h-2 w-2 rounded-full bg-white/25" />
          <motion.span
            animate={{ opacity: [1, 0.4, 1] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
            className="h-2 w-2 rounded-full bg-[#FE741F]"
          />
        </div>
        <span className="font-mono text-[10px] tracking-widest uppercase text-white/50 truncate max-w-[65%]">
          {project.liveUrl
            ? project.liveUrl.replace(/^https?:\/\//, "").replace(/\/$/, "")
            : `ks-product://${project.slug}`}
        </span>
        <motion.span
          animate={{ scale: [1, 1.35, 1], opacity: [0.9, 0.4, 0.9] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className={cn(
            "h-1.5 w-1.5 rounded-full",
            isBlue ? "bg-[#2934BC]" : "bg-[#FE741F]"
          )}
        />
      </div>

      {/* Domain-Specific Animated Interface Composition */}
      <div className="relative z-10 flex h-[calc(100%-37px)] flex-col justify-between p-5 sm:p-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="inline-block font-mono text-[10px] uppercase tracking-[0.18em] text-[#FE741F]">
              {project.category}
            </span>
            <h4 className="mt-1 text-base sm:text-lg font-bold tracking-tight text-white">
              {project.title}
            </h4>
          </div>
          <span className="inline-flex items-center gap-1.5 rounded border border-white/15 bg-white/5 px-2 py-0.5 font-mono text-[10px] text-white/75">
            <motion.span
              animate={{ opacity: [1, 0.2, 1] }}
              transition={{ duration: 1.6, repeat: Infinity }}
              className="h-1.5 w-1.5 rounded-full bg-[#FE741F]"
            />
            {project.status}
          </span>
        </div>

        {/* Animated UI Wireframe Modules */}
        <div className="grid grid-cols-12 gap-3 my-auto py-3">
          {project.previewStyle === "ai-video-studio" ||
          project.previewStyle === "affiliate-clipper" ? (
            <>
              <div className="col-span-4 rounded border border-white/10 bg-white/[0.04] p-2.5 space-y-2">
                <motion.div
                  animate={{ width: ["35%", "65%", "35%"] }}
                  transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut" }}
                  className="h-1.5 rounded bg-[#FE741F]"
                />
                <div className="h-1.5 w-full rounded bg-white/20" />
                <div className="h-1.5 w-4/5 rounded bg-white/15" />
                <div className="h-1.5 w-3/5 rounded bg-white/10" />
              </div>
              <div className="col-span-8 rounded border border-white/10 bg-[#2934BC]/25 p-2.5 flex flex-col justify-between">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[9px] text-white/60">
                    RENDER PIPELINE
                  </span>
                  <motion.span
                    animate={{ opacity: [1, 0.35, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    className="font-mono text-[9px] text-[#FE741F]"
                  >
                    ACTIVE
                  </motion.span>
                </div>
                <div className="mt-3 space-y-1.5">
                  <div className="h-2 w-full rounded bg-white/10 overflow-hidden">
                    <motion.div
                      animate={{ width: ["25%", "92%", "25%"] }}
                      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                      className="h-full bg-[#FE741F]"
                    />
                  </div>
                  <div className="h-2 w-full rounded bg-white/10 overflow-hidden">
                    <motion.div
                      animate={{ width: ["60%", "30%", "85%", "60%"] }}
                      transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                      className="h-full bg-[#2934BC]"
                    />
                  </div>
                </div>
              </div>
            </>
          ) : project.previewStyle === "analytics-radar" ||
            project.previewStyle === "esports-platform" ? (
            <>
              <div className="col-span-7 rounded border border-white/10 bg-white/[0.04] p-3 flex items-end gap-1.5 h-20">
                {[
                  { h1: "33%", h2: "55%", color: "bg-[#2934BC]/70", dur: 2.6 },
                  { h1: "66%", h2: "42%", color: "bg-[#2934BC]", dur: 3.1 },
                  { h1: "48%", h2: "70%", color: "bg-white/25", dur: 2.8 },
                  { h1: "84%", h2: "58%", color: "bg-[#FE741F]", dur: 2.4 },
                  { h1: "72%", h2: "90%", color: "bg-[#FE741F]/70", dur: 3.3 },
                ].map((bar, i) => (
                  <motion.div
                    key={i}
                    animate={{ height: [bar.h1, bar.h2, bar.h1] }}
                    transition={{
                      duration: bar.dur,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: i * 0.15,
                    }}
                    className={cn("w-1/5 rounded-t", bar.color)}
                  />
                ))}
              </div>
              <div className="col-span-5 rounded border border-white/10 bg-white/[0.04] p-3 flex flex-col justify-between">
                <div className="h-2 w-12 rounded bg-white/30" />
                <motion.div
                  animate={{ opacity: [0.65, 1, 0.65] }}
                  transition={{ duration: 2.5, repeat: Infinity }}
                  className="h-5 w-16 rounded bg-[#2934BC]/60 border border-[#2934BC]"
                />
                <motion.div
                  animate={{ width: ["40%", "100%", "40%"] }}
                  transition={{ duration: 3.8, repeat: Infinity, ease: "easeInOut" }}
                  className="h-1.5 rounded bg-white/20"
                />
              </div>
            </>
          ) : (
            <>
              <div className="col-span-5 rounded border border-white/10 bg-[#2934BC]/30 p-3 space-y-2">
                <motion.div
                  animate={{ width: ["40%", "75%", "40%"] }}
                  transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut" }}
                  className="h-2 rounded bg-[#FE741F]"
                />
                <div className="h-2 w-5/6 rounded bg-white/25" />
                <div className="h-2 w-2/3 rounded bg-white/15" />
              </div>
              <div className="col-span-7 rounded border border-white/10 bg-white/[0.04] p-3 grid grid-cols-2 gap-2">
                <motion.div
                  animate={{ opacity: [0.5, 0.9, 0.5] }}
                  transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
                  className="rounded bg-white/10 h-12"
                />
                <motion.div
                  animate={{ opacity: [0.9, 0.5, 0.9] }}
                  transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
                  className="rounded bg-white/10 h-12"
                />
              </div>
            </>
          )}
        </div>

        {/* Tech Tag Footer */}
        <div className="flex flex-wrap items-center gap-1.5">
          {project.technologies.slice(0, 3).map((tech) => (
            <span
              key={tech}
              className="rounded bg-white/[0.07] px-2 py-0.5 font-mono text-[10px] text-white/75"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
