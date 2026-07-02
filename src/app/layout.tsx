import type { Metadata } from "next";
import { Inter, Geist_Mono } from "next/font/google";
import { Providers } from "@/components/Providers";
import { SiteShell } from "@/components/layout/SiteShell";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Alex Morgan | Senior Software Engineer",
    template: "%s | Alex Morgan",
  },
  description:
    "Senior Software Engineer portfolio — React, Next.js, TypeScript, and cloud-native development.",
  keywords: [
    "software engineer",
    "full stack developer",
    "React",
    "Next.js",
    "TypeScript",
    "portfolio",
  ],
  authors: [{ name: "Alex Morgan" }],
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Alex Morgan Portfolio",
    title: "Alex Morgan | Senior Software Engineer",
    description:
      "Senior Software Engineer portfolio — React, Next.js, TypeScript, and cloud-native development.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Alex Morgan | Senior Software Engineer",
    description:
      "Senior Software Engineer portfolio — React, Next.js, TypeScript, and cloud-native development.",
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
  return (
    <html lang="en" suppressHydrationWarning className="dark">
      <body
        className={`${inter.variable} ${geistMono.variable} min-h-screen antialiased`}
      >
        <Providers>
          <SiteShell>{children}</SiteShell>
        </Providers>
      </body>
    </html>
  );
}
