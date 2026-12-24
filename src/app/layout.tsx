import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { LanguageProvider } from "@/components/i18n/LanguageProvider";
import { ScrollProgressBar } from "@/components/ui/ScrollProgressBar";
import { siteConfig } from "@/config/site";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin", "vietnamese"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || siteConfig.url
  ),
  title: {
    default: `${siteConfig.name} — Kiến tạo sản phẩm số. Định hình tương lai.`,
    template: `%s | ${siteConfig.name}`,
  },
  description:
    "KISON SOFTWARE thiết kế và phát triển phần mềm, nền tảng số và giải pháp công nghệ giúp biến ý tưởng tham vọng thành sản phẩm thực tế có giá trị.",
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: "/assets/images/logo.png",
    shortcut: "/assets/images/logo.png",
    apple: "/assets/images/logo.png",
  },
  openGraph: {
    type: "website",
    locale: "vi_VN",
    url: siteConfig.url,
    siteName: siteConfig.name,
    title: `${siteConfig.name} — Kiến tạo sản phẩm số. Định hình tương lai.`,
    description:
      "KISON SOFTWARE thiết kế và phát triển phần mềm, nền tảng số và giải pháp công nghệ.",
    images: [
      {
        url: "/assets/images/og-image.png",
        width: 1200,
        height: 630,
        alt: "KISON SOFTWARE — Building Digital Products",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} — Kiến tạo sản phẩm số`,
    description:
      "Thiết kế và phát triển phần mềm, nền tảng số và giải pháp AI tự động hóa.",
    images: ["/assets/images/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    alternateName: siteConfig.shortName,
    url: siteConfig.url,
    logo: `${siteConfig.url}/assets/images/logo.png`,
    email: siteConfig.contact.primaryEmail,
    telephone: siteConfig.contact.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.contact.addressLocal,
      addressLocality: "Hanoi",
      addressCountry: "VN",
    },
    sameAs: [siteConfig.social.facebook, siteConfig.social.youtube],
  };

  return (
    <html
      lang="vi"
      className={`${plusJakarta.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen flex flex-col bg-[#F7F8FC] text-[#111827] antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd),
          }}
        />
        <LanguageProvider>
          <ScrollProgressBar />
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
