"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { siteData } from "@/data/siteData";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
          scrolled
            ? "border-b border-[#0B131C]/10 bg-white/95 text-[#0B131C] shadow-[0_6px_24px_-14px_rgba(11,19,28,0.14)] backdrop-blur-md"
            : "bg-gradient-to-b from-[#37263A]/60 to-transparent text-white"
        }`}
      >
        <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-5 sm:h-20 sm:px-8 lg:px-12">
          {/* Brand Logo */}
          <Link
            href="/"
            className="group inline-flex items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#01BF63]"
          >
            <span
              aria-hidden="true"
              className="flex h-7 w-7 items-center justify-center rounded-full bg-[#01BF63] text-[#0B131C] transition-transform duration-300 group-hover:scale-105"
            >
              <span className="h-2 w-2 rounded-full bg-[#ECFF07]" />
            </span>
            <span className="font-serif text-[1.6rem] font-medium tracking-[0.03em] sm:text-[1.75rem]">
              {siteData.brand.name}
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-7 md:flex lg:gap-9"
          >
            {siteData.header.navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="group relative py-2 text-[13px] font-normal uppercase tracking-[0.16em] transition-opacity duration-300 hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#01BF63]"
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-1 h-[2px] origin-left scale-x-0 bg-[#01BF63] transition-transform duration-300 group-hover:scale-x-100"
                />
              </a>
            ))}

            <motion.a
              href={siteData.header.cta.href}
              whileHover={prefersReducedMotion ? undefined : { y: -2 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="inline-flex min-h-10 items-center justify-center rounded-full bg-[#01BF63] px-5 text-xs font-medium uppercase tracking-[0.18em] text-[#0B131C] transition-colors duration-300 hover:bg-[#ECFF07] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#01BF63]"
            >
              {siteData.header.cta.label}
            </motion.a>
          </nav>

          {/* Mobile Menu Trigger */}
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label="Open navigation menu"
            className="inline-flex min-h-11 min-w-11 items-center justify-end gap-2.5 text-xs uppercase tracking-[0.18em] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#01BF63] md:hidden"
          >
            <span>{siteData.header.mobileMenuLabel}</span>
            <span className="flex flex-col gap-1.5" aria-hidden="true">
              <span
                className={`block h-px w-6 transition-colors ${
                  scrolled ? "bg-[#0B131C]" : "bg-white"
                }`}
              />
              <span className="block h-px w-4 self-end bg-[#01BF63]" />
            </span>
          </button>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-navigation"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.3,
              ease: "easeOut",
            }}
            className="fixed inset-0 z-50 flex flex-col justify-between bg-[#37263A] px-6 py-6 text-white md:hidden"
          >
            <div className="flex h-12 items-center justify-between">
              <span className="inline-flex items-center gap-2.5 font-serif text-[1.6rem] font-medium tracking-[0.03em] text-[#FDF5C6]">
                <span
                  aria-hidden="true"
                  className="flex h-6 w-6 items-center justify-center rounded-full bg-[#01BF63]"
                >
                  <span className="h-2 w-2 rounded-full bg-[#ECFF07]" />
                </span>
                <span>{siteData.brand.name}</span>
              </span>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex min-h-11 min-w-11 items-center justify-end gap-2 text-xs uppercase tracking-[0.18em] text-[#FDF5C6] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#ECFF07]"
              >
                <span>{siteData.header.closeMenuLabel}</span>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="h-5 w-5 stroke-current"
                  fill="none"
                  strokeWidth={1.5}
                >
                  <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
            </div>

            <nav
              aria-label="Mobile links"
              className="my-auto flex flex-col divide-y divide-white/12"
            >
              {siteData.header.navLinks.map((item, index) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: prefersReducedMotion ? 0 : 0.35,
                    delay: prefersReducedMotion ? 0 : 0.05 + index * 0.04,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="flex items-center justify-between py-4 font-serif text-3xl font-normal tracking-[0.01em] text-white transition-colors hover:text-[#FDF5C6]"
                >
                  <span>{item.label}</span>
                  <span
                    aria-hidden="true"
                    className="font-sans text-xs font-medium text-[#ECFF07]"
                  >
                    0{index + 1}
                  </span>
                </motion.a>
              ))}

              <div className="pt-6">
                <a
                  href={siteData.header.cta.href}
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex min-h-12 w-full items-center justify-center rounded-full bg-[#01BF63] px-6 text-xs font-medium uppercase tracking-[0.2em] text-[#0B131C] transition-colors hover:bg-[#ECFF07]"
                >
                  {siteData.header.cta.label}
                </a>
              </div>
            </nav>

            <div className="border-t border-white/15 pt-5">
              <p className="text-xs uppercase tracking-[0.2em] text-[#FDF5C6]/80">
                {siteData.brand.domain}
              </p>
              <p className="mt-1 text-sm text-white/75">
                {siteData.brand.tagline}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
