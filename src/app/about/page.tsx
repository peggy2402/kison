import type { Metadata } from "next";
import React from "react";
import { AboutClient } from "@/components/about/AboutClient";

export const metadata: Metadata = {
  title: "Giới thiệu | About",
  description:
    "Tìm hiểu về KISON SOFTWARE — câu chuyện thương hiệu, tầm nhìn, sứ mệnh, giá trị cốt lõi và triết lý kỹ thuật.",
  alternates: {
    canonical: "/about",
  },
};

export default function AboutPage() {
  return <AboutClient />;
}
