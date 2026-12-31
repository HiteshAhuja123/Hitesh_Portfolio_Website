import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import ThemeProvider from "@/components/ThemeProvider";
import Navbar from "@/components/Navbar";
import SoftCursor from "@/components/ui/SoftCursor";
import CommandPalette from "@/components/ui/CommandPalette";

const geistSans = Geist({
  subsets: ["latin"],
  variable: "--font-geist-sans",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const geistMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-geist-mono",
  weight: ["400", "500", "600"],
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#F7F6FA",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://hitesh-portfolio-website.vercel.app"),
  title: {
    default: "Hitesh Ahuja — Full Stack Software Engineer",
    template: "%s | Hitesh Ahuja",
  },
  description:
    "Hitesh Ahuja is a Full Stack Software Engineer at ICICI Lombard, building customer-facing insurance products with Next.js, React, Angular, TypeScript and AI integrations.",
  keywords: [
    "Hitesh Ahuja",
    "Full Stack Developer",
    "Software Engineer",
    "Next.js",
    "React",
    "Angular",
    "TypeScript",
    "AI",
    "Insurance Technology",
  ],
  authors: [{ name: "Hitesh Ahuja" }],
  creator: "Hitesh Ahuja",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "https://hitesh-portfolio-website.vercel.app",
    siteName: "Hitesh Ahuja",
    title: "Hitesh Ahuja — Full Stack Software Engineer",
    description:
      "Full Stack Software Engineer at ICICI Lombard — Next.js, React, Angular, TypeScript and AI-integrated product engineering.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Hitesh Ahuja — Full Stack Software Engineer",
    description:
      "Full Stack Software Engineer at ICICI Lombard — Next.js, React, Angular, TypeScript and AI-integrated product engineering.",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body className="bg-[var(--bg-canvas)] text-[var(--ink-primary)] antialiased">
        <ThemeProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[200] focus:rounded-full focus:bg-[var(--ink-primary)] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white focus:shadow-lg"
          >
            Skip to content
          </a>
          <SoftCursor />
          <Navbar />
          {children}
          <CommandPalette />
        </ThemeProvider>
      </body>
    </html>
  );
}
