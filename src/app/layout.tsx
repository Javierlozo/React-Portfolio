import "../styles/globals.css";
import { Archivo, JetBrains_Mono } from "next/font/google";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { ThemeProvider } from "../contexts/ThemeContext";
import StructuredData from "../components/StructuredData";
import ConsoleMessage from "../components/ConsoleMessage";
import ErrorBoundary from "../components/ErrorBoundary";
import AIChatButton from "../components/AIChatButton";
import PageTracker from "../components/PageTracker";
import SiteChrome from "../components/SiteChrome";
import CommandPalette from "../components/CommandPalette";
import { getSearchIndex } from "../lib/search-index";
import { ReactNode } from "react";
import { headers } from "next/headers";

// One family for everything. Archivo's width axis gives the display type its
// expanded, drafting-sheet cut without a second font file.
const archivo = Archivo({
  subsets: ["latin"],
  display: "swap",
  axes: ["wdth"],
  variable: "--font-sans",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600"],
  variable: "--font-mono",
});

export const metadata = {
  title: {
    default: "Luis Javier Lozoya | Software Engineer · Application Security · AI/LLM Security",
    template: "%s | Luis Javier Lozoya"
  },
  description: "Software engineer focused on application and AI/LLM security in Charleston, SC. GIAC GCIH + GSEC + GFACT certified. I ship llm-audit, an OWASP LLM Top 10 static analyzer for TypeScript and JavaScript, and secure React, Next.js, and AWS applications.",
  keywords: [
    "Application Security Engineer",
    "AppSec Engineer",
    "Security Engineer",
    "DevSecOps Engineer",
    "Cloud Security Engineer",
    "LLM Security",
    "AI Security",
    "AI Security Engineer",
    "OWASP LLM Top 10",
    "Prompt Injection",
    "Semgrep rules",
    "Static Analysis",
    "Web Application Security",
    "Web Application Penetration Testing",
    "Penetration Testing",
    "OWASP Top 10",
    "GIAC GCIH",
    "GIAC GSEC",
    "GIAC GFACT",
    "AWS Security",
    "AWS Cognito security",
    "AWS IAM",
    "AWS Lambda security",
    "AWS Engineer",
    "Full Stack Engineer",
    "Software Engineer",
    "React",
    "Next.js",
    "TypeScript",
    "Python",
    "Node.js",
    "Charleston SC"
  ],
  authors: [{ name: "Luis Javier Lozoya" }],
  creator: "Luis Javier Lozoya",
  publisher: "Luis Javier Lozoya",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL('https://www.luislozoya.com'),
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: "Luis Javier Lozoya | Software Engineer · Application Security · AI/LLM Security",
    description: "Software engineer focused on application and AI/LLM security in Charleston, SC. GIAC GCIH + GSEC + GFACT certified. I ship llm-audit, an OWASP LLM Top 10 static analyzer for TypeScript and JavaScript, and secure React, Next.js, and AWS applications.",
    url: 'https://www.luislozoya.com',
    siteName: 'Luis Javier Lozoya Portfolio',
    locale: 'en_US',
    type: 'website',
    images: [{ url: 'https://www.luislozoya.com/opengraph-image', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: "Luis Javier Lozoya | Software Engineer · Application Security · AI/LLM Security",
    description: "Software engineer focused on application and AI/LLM security in Charleston, SC. GIAC GCIH + GSEC + GFACT certified. I ship llm-audit, an OWASP LLM Top 10 static analyzer for TypeScript and JavaScript, and secure React, Next.js, and AWS applications.",
    creator: '@javierlozo',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  verification: {
    google: '3MISRalS7k_ViK4lL238leBPWqs-UBvJoQ0ay1cnwfo',
  },
};

export default async function RootLayout({ children }: { children: ReactNode }) {
  const nonce = (await headers()).get("x-nonce") ?? undefined;

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link
          rel="apple-touch-icon"
          sizes="180x180"
          href="/apple-touch-icon.png"
        />
        <link
          rel="icon"
          type="image/png"
          sizes="32x32"
          href="/favicon-light-32x32.png"
          media="(prefers-color-scheme: light)"
        />
        <link
          rel="icon"
          type="image/png"
          sizes="16x16"
          href="/favicon-light-16x16.png"
          media="(prefers-color-scheme: light)"
        />
        <link
          rel="icon"
          type="image/png"
          sizes="32x32"
          href="/favicon-32x32.png"
          media="(prefers-color-scheme: dark)"
        />
        <link
          rel="icon"
          type="image/png"
          sizes="16x16"
          href="/favicon-16x16.png"
          media="(prefers-color-scheme: dark)"
        />
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="manifest" href="/site.webmanifest" />
        <meta name="theme-color" content="#FAFAFB" media="(prefers-color-scheme: light)" />
        <meta name="theme-color" content="#131417" media="(prefers-color-scheme: dark)" />
        <meta name="msapplication-TileColor" content="#131417" />
        <link rel="alternate" type="application/rss+xml" title="Luis Javier Lozoya, writing" href="/feed.xml" />
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5, viewport-fit=cover" />
        <script
          nonce={nonce}
          suppressHydrationWarning
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem('theme');var c=t==='light'||t==='dark'?t:(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');document.documentElement.classList.add(c);}catch(e){document.documentElement.classList.add('light');}`,
          }}
        />
      </head>
      <body className={`${archivo.variable} ${jetbrainsMono.variable} font-sans min-h-screen`}>
        <StructuredData />
        <ConsoleMessage />
        <ThemeProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-modal focus:px-4 focus:py-2 focus:bg-surface-elevated focus:text-content focus:rounded focus:border focus:border-divider focus:text-sm focus:font-medium"
          >
            Skip to main content
          </a>
          <SiteChrome>
            <Navbar />
          </SiteChrome>
          <main id="main-content">
            <ErrorBoundary>{children}</ErrorBoundary>
          </main>
          <SiteChrome>
            <Footer />
            <AIChatButton />
          </SiteChrome>
          <PageTracker />
          <CommandPalette docs={getSearchIndex()} />
        </ThemeProvider>
      </body>
    </html>
  );
}
