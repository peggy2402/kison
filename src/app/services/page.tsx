import type { Metadata } from "next";
import React from "react";
import { ServicesClient } from "@/components/services/ServicesClient";

export const metadata: Metadata = {
  title: "Dịch vụ | Services",
  description:
    "Dịch vụ phát triển phần mềm tại KISON SOFTWARE: Website & Web App, Mobile App, Phần mềm theo yêu cầu, AI & Tự động hóa, UI/UX và Chuyển đổi số.",
  alternates: {
    canonical: "/services",
  },
};

export default function ServicesPage() {
  return <ServicesClient />;
}
