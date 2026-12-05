"use client";
import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";
import { useTheme } from "../contexts/ThemeContext";
import { OPEN_EVENT } from "./CommandPalette";
import { FRAME } from "./ui/Section";

type NavLink = { label: string; id?: string; href?: string };

// Home-page order, left to right, so the active link moves steadily right
// as you scroll.
const LINKS: NavLink[] = [
  { label: "Work", id: "llm-audit" },
  { label: "Experience", id: "experience" },
  { label: "Labs", id: "security-labs" },
  { label: "Writing", id: "writing" },
  { label: "About", id: "about" },
  { label: "Contact", id: "contact" },
];

// Mobile gets the pages too, since there is room.
const MOBILE_EXTRA: NavLink[] = [
  { label: "Credentials", id: "certifications" },
  { label: "Fit Check", id: "fit-check" },
  { label: "LLM Red Team Lab", href: "/ai-playground" },
  { label: "AppSec Notes", href: "/notes" },
  { label: "Blog", href: "/blog" },
  { label: "Now", href: "/now" },
];

// Sections a nav link stands for. Projects and credentials light up Work
// and Experience respectively, so the bar never goes blank mid-page.
const SECTION_TO_LINK: Record<string, string> = {
  "llm-audit": "llm-audit",
  portfolio: "llm-audit",
  experience: "experience",
  certifications: "experience",
  "security-labs": "security-labs",
  "appsec-notes": "security-labs",
  writing: "writing",
  about: "about",
  "fit-check": "contact",
  contact: "contact",
};

const PAGE_TO_LINK: Record<string, string> = {
  "/labs": "security-labs",
  "/notes": "writing",
  "/blog": "writing",
  "/now": "about",
  "/ai-playground": "llm-audit",
};

function SunIcon() {
  return (
    <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">
      <circle cx="8" cy="8" r="3" />
      <path d="M8 1v1.5M8 13.5V15M1 8h1.5M13.5 8H15M3 3l1.1 1.1M11.9 11.9 13 13M3 13l1.1-1.1M11.9 4.1 13 3" />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round">
      <path d="M13.5 9.6A5.5 5.5 0 0 1 6.4 2.5a5.5 5.5 0 1 0 7.1 7.1Z" />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg viewBox="0 0 16 16" width="15" height="15" aria-hidden fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
      <circle cx="7" cy="7" r="4.5" />
      <path d="m10.5 10.5 3.5 3.5" />
    </svg>
  );
}

const iconButton =
  "inline-flex h-9 w-9 items-center justify-center rounded-md text-content-subtle transition-colors hover:bg-gray-100 hover:text-content dark:hover:bg-gray-800";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [active, setActive] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const [isMac, setIsMac] = useState(true);
  const { theme, toggleTheme } = useTheme();
  const pathname = usePathname();

  useEffect(() => {
    setIsMac(/Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent));
  }, []);

  // Close the sheet on route change and on Escape; lock scroll while open.
  useEffect(() => setIsOpen(false), [pathname]);
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setIsOpen(false);
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [isOpen]);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 8);
      if (window.scrollY < 200) setActive("");
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    if (pathname !== "/") return () => window.removeEventListener("scroll", onScroll);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(SECTION_TO_LINK[entry.target.id] ?? "");
        });
      },
      { rootMargin: "-30% 0px -60% 0px" }
    );
    Object.keys(SECTION_TO_LINK).forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [pathname]);

  const pageActive = Object.entries(PAGE_TO_LINK).find(([prefix]) => pathname.startsWith(prefix))?.[1];
  const current = pathname === "/" ? active : pageActive;

  const hrefFor = (link: NavLink) =>
    link.href ?? (pathname === "/" ? `#${link.id}` : `/#${link.id}`);

  const openSearch = () => {
    setIsOpen(false);
    window.dispatchEvent(new Event(OPEN_EVENT));
  };

  const onWordmark = (e: React.MouseEvent) => {
    if (pathname === "/") {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <>
    <header
      id="main-navbar"
      className={`fixed inset-x-0 top-0 z-nav transition-colors duration-200 ${
        scrolled || isOpen
          ? "border-b border-divider bg-surface/90 backdrop-blur-md supports-[backdrop-filter]:bg-surface/80"
          : "border-b border-transparent bg-surface"
      }`}
    >
      <nav aria-label="Primary" className={`${FRAME} flex h-16 items-center gap-6`}>
        <Link
          href="/"
          onClick={onWordmark}
          className="font-display flex items-center gap-2.5 text-[0.9375rem] font-semibold tracking-tight text-content hover:text-content"
        >
          {/* The LL mark. Two files because the letters invert with the theme;
              alt is empty since the name sits right next to it. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/light.png" alt="" width={25} height={22} className="h-[22px] w-auto dark:hidden" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/dark.png" alt="" width={25} height={22} className="hidden h-[22px] w-auto dark:block" />
          Luis Javier Lozoya
        </Link>

        <ul className="ml-auto hidden items-center gap-1 lg:flex">
          {LINKS.map((link) => {
            const isActive = current === link.id;
            return (
              <li key={link.label}>
                <a
                  href={hrefFor(link)}
                  aria-current={isActive ? "true" : undefined}
                  className={`rounded-md px-2.5 py-1.5 text-[0.9375rem] transition-colors ${
                    isActive
                      ? "text-content"
                      : "text-content-subtle hover:text-content"
                  }`}
                >
                  <span className="relative">
                    {link.label}
                    {isActive && (
                      // One underline that slides from link to link as the
                      // reader scrolls, instead of blinking between them.
                      <motion.span
                        layoutId="nav-underline"
                        aria-hidden
                        className="absolute -bottom-1 left-0 right-0 h-px bg-current"
                        transition={{ type: "spring", stiffness: 420, damping: 38 }}
                      />
                    )}
                  </span>
                </a>
              </li>
            );
          })}
        </ul>

        <div className="ml-auto flex items-center gap-1 lg:ml-2">
          <button
            type="button"
            onClick={openSearch}
            className={`${iconButton} sm:w-auto sm:gap-2 sm:px-2.5`}
            aria-label="Search labs, writing and notes"
          >
            <SearchIcon />
            <kbd className="hidden font-sans text-xs text-content-subtle sm:inline">
              {isMac ? "⌘K" : "Ctrl K"}
            </kbd>
          </button>
          <button
            type="button"
            onClick={(e) => toggleTheme({ x: e.clientX, y: e.clientY })}
            className={iconButton}
            aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}
          >
            {theme === "dark" ? <SunIcon /> : <MoonIcon />}
          </button>
          <a
            href="/resume/Resume.pdf"
            target="_blank"
            rel="noopener"
            className="ml-1 hidden h-9 items-center rounded-md border border-gray-300 px-3 text-sm font-medium text-content transition-colors hover:border-gray-900 hover:text-content dark:border-gray-700 dark:hover:border-gray-300 sm:inline-flex"
          >
            Resume
          </a>
          <button
            type="button"
            onClick={() => setIsOpen((v) => !v)}
            className={`${iconButton} lg:hidden`}
            aria-label={isOpen ? "Close menu" : "Open menu"}
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
          >
            <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
              {isOpen ? <path d="m3.5 3.5 9 9m0-9-9 9" /> : <path d="M2 5h12M2 11h12" />}
            </svg>
          </button>
        </div>
      </nav>
    </header>

      {/* Outside the header: its backdrop-filter would make it the containing
          block for this fixed sheet and collapse it to the header's height. */}
      {isOpen && (
        <div
          id="mobile-menu"
          className="fixed inset-x-0 bottom-0 top-16 z-modal overflow-y-auto border-t border-divider bg-surface lg:hidden"
          data-lenis-prevent
        >
          <div className={`${FRAME} py-6`}>
            <ul className="space-y-1">
              {LINKS.map((link) => (
                <li key={link.label}>
                  <a
                    href={hrefFor(link)}
                    onClick={() => setIsOpen(false)}
                    className="font-display block py-2 text-2xl font-semibold tracking-tight text-content"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <ul className="mt-8 grid grid-cols-2 gap-x-6 gap-y-3 border-t border-divider pt-6">
              {MOBILE_EXTRA.map((link) => (
                <li key={link.label}>
                  {link.href ? (
                    <Link href={link.href} className="text-content-muted hover:text-content">
                      {link.label}
                    </Link>
                  ) : (
                    <a href={hrefFor(link)} onClick={() => setIsOpen(false)} className="text-content-muted hover:text-content">
                      {link.label}
                    </a>
                  )}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex gap-3">
              <a
                href="/resume/Resume.pdf"
                target="_blank"
                rel="noopener"
                className="inline-flex h-11 flex-1 items-center justify-center rounded-md bg-gray-900 text-[0.9375rem] font-medium text-white hover:text-white dark:bg-gray-50 dark:text-gray-900 dark:hover:text-gray-900"
              >
                Resume (PDF)
              </a>
              <button
                type="button"
                onClick={openSearch}
                className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-md border border-gray-300 text-[0.9375rem] font-medium text-content dark:border-gray-700"
              >
                <SearchIcon /> Search
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
