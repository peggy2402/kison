import type { Metadata } from "next";
import React from "react";
import { projects } from "@/data/projects";
import { ProjectsDirectory } from "@/components/projects/ProjectsDirectory";
import { ContactCTA } from "@/components/ui/ContactCTA";

export const metadata: Metadata = {
  title: "Dự án | Projects",
  description:
    "Khám phá các sản phẩm phần mềm, ứng dụng web, di động, nền tảng gaming và công cụ tự động hóa AI do KISON SOFTWARE xây dựng.",
  alternates: {
    canonical: "/projects",
  },
};

export default function ProjectsPage() {
  return (
    <>
      <ProjectsDirectory projects={projects} />
      <ContactCTA />
    </>
  );
}
