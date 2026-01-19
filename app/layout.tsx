import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { AppProvider } from "@/stores";
import { I18nProvider, i18nResources } from "@/i18n";
import { ThemeProvider } from "@/layout/ThemeProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Lanus - Enterprise AI Application",
  description: "A modern, scalable web application built with Next.js 16, React 19, and TypeScript. Enterprise-grade architecture ready for production.",
  keywords: ["Next.js", "React", "TypeScript", "Enterprise", "AI"],
  authors: [{ name: "Lanus Team" }],
  openGraph: {
    title: "Lanus",
    description: "Enterprise AI Application Platform",
    type: "website",
  },
};

/**
 * Root Layout Component
 *
 * This is the root layout that wraps all pages in the application.
 * It provides:
 * - Global providers (AppProvider, I18nProvider, ThemeProvider)
 * - Font configuration
 * - Global styles
 * - HTML structure
 *
 * Architecture: Based on LobeChat's enterprise-level design
 */
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#000000" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {/* Global Providers */}
        <AppProvider>
          <ThemeProvider>
            <I18nProvider locale="en" resources={i18nResources}>
              {/* Page Content */}
              {children}
            </I18nProvider>
          </ThemeProvider>
        </AppProvider>
      </body>
    </html>
  );
}

