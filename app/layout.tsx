import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { SiteFooter, SiteHeader } from "./components";
import { siteBasePath } from "./site-data";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  "https://lei-ge-research-fashion.polaron-0639.chatgpt.site";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Lei Ge (雷鸽) — Scientific AI × Computational Fashion",
    template: "%s · Lei Ge (雷鸽)",
  },
  description:
    "Lei Ge (雷鸽) is a Postdoctoral Research Associate at Imperial College London studying LLM alignment and interpretability and building agents for scientific discovery.",
  authors: [{ name: "Lei Ge (雷鸽)" }],
  keywords: [
    "Lei Ge",
    "雷鸽",
    "large language models",
    "AI for science",
    "materials science",
    "interpretable AI",
    "LLM alignment",
    "computational fashion",
    "diving",
    "creative practice",
  ],
  icons: {
    icon: `${siteBasePath}/favicon.png`,
    shortcut: `${siteBasePath}/favicon.png`,
    apple: `${siteBasePath}/favicon.png`,
  },
  openGraph: {
    type: "website",
    title: "Lei Ge (雷鸽) — Scientific AI × Computational Fashion",
    description:
      "LLM alignment, interpretability, and agents for scientific discovery.",
    images: [
      {
        url: `${siteBasePath}/og-life.png`,
        width: 1200,
        height: 630,
        alt: "Lei Ge (雷鸽) — Scientific AI, computational fashion, and life",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Lei Ge (雷鸽) — Scientific AI × Computational Fashion",
    description:
      "LLM alignment, interpretability, and agents for scientific discovery.",
    images: [`${siteBasePath}/og-life.png`],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <SiteHeader />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
