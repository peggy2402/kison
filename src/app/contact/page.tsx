import type { Metadata } from "next";
import React from "react";
import { ContactClient } from "@/components/contact/ContactClient";

export const metadata: Metadata = {
  title: "Liên hệ | Contact",
  description:
    "Liên hệ với KISON SOFTWARE để trao đổi về phát triển website, ứng dụng di động, phần mềm theo yêu cầu hoặc giải pháp AI tự động hóa.",
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  return <ContactClient />;
}
