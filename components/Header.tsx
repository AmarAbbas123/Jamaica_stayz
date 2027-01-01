"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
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
            ? "border-b border-deep-green/12 bg-white/95 text-deep-green shadow-[0_6px_24px_-14px_rgba(2,78,19,0.16)] backdrop-blur-md"
            : "bg-gradient-to-b from-deep-green/65 to-transparent text-white"
        }`}
      >
        <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-5 sm:h-20 sm:px-8 lg:px-12">
          {/* Brand Logo (unmodified colours & natural aspect ratio on white panel when over hero) */}
          <Link
            href="/"
            aria-label={siteData.brand.name}
            className={`inline-flex items-center rounded-full transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold ${
              scrolled
                ? "px-1 py-1"
                : "bg-white/95 px-3 py-1.5 shadow-[0_8px_24px_-8px_rgba(2,78,19,0.35)]"
            }`}
          >
            <Image
              src={siteData.brand.logo.src}
              alt={siteData.brand.logo.alt}
              width={siteData.brand.logo.width}
              height={siteData.brand.logo.height}
              preload
              className="h-8 w-auto sm:h-9"
            />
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
                className={`group relative py-2 text-[13px] font-normal uppercase tracking-[0.16em] transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold ${
                  scrolled
                    ? "text-logo-green hover:text-bright-green"
                    : "text-white hover:text-soft-cream"
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-1 h-[2px] origin-left scale-x-0 bg-gold transition-transform duration-300 group-hover:scale-x-100"
                />
              </a>
            ))}

            <motion.a
              href={siteData.header.cta.href}
              whileHover={prefersReducedMotion ? undefined : { y: -2 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="inline-flex min-h-10 items-center justify-center rounded-full bg-logo-green px-5 text-xs font-medium uppercase tracking-[0.18em] text-white transition-colors duration-300 hover:bg-bright-green focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold"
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
            className="inline-flex min-h-11 min-w-11 items-center justify-end gap-2.5 text-xs uppercase tracking-[0.18em] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold md:hidden"
          >
            <span>{siteData.header.mobileMenuLabel}</span>
            <span className="flex flex-col gap-1.5" aria-hidden="true">
              <span
                className={`block h-px w-6 transition-colors ${
                  scrolled ? "bg-deep-green" : "bg-white"
                }`}
              />
              <span className="block h-px w-4 self-end bg-gold" />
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
            className="fixed inset-0 z-50 flex flex-col justify-between bg-deep-green px-6 py-6 text-white md:hidden"
          >
            <div className="flex h-12 items-center justify-between">
              <div className="inline-flex items-center rounded-xl bg-white px-3 py-1.5">
                <Image
                  src={siteData.brand.logo.src}
                  alt={siteData.brand.logo.alt}
                  width={siteData.brand.logo.width}
                  height={siteData.brand.logo.height}
                  className="h-7 w-auto"
                />
              </div>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Close navigation menu"
                className="inline-flex min-h-11 min-w-11 items-center justify-end gap-2 text-xs uppercase tracking-[0.18em] text-soft-cream focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold"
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
              className="my-auto flex flex-col divide-y divide-white/15"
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
                  className="flex items-center justify-between py-4 font-serif text-3xl font-normal tracking-[0.01em] text-white transition-colors hover:text-soft-cream"
                >
                  <span>{item.label}</span>
                  <span
                    aria-hidden="true"
                    className="inline-flex items-center rounded-full bg-sun-yellow px-2 py-0.5 font-sans text-[10px] font-medium text-deep-green"
                  >
                    0{index + 1}
                  </span>
                </motion.a>
              ))}

              <div className="pt-6">
                <a
                  href={siteData.header.cta.href}
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex min-h-12 w-full items-center justify-center rounded-full bg-logo-green px-6 text-xs font-medium uppercase tracking-[0.2em] text-white transition-colors hover:bg-bright-green"
                >
                  {siteData.header.cta.label}
                </a>
              </div>
            </nav>

            <div className="border-t border-white/15 pt-5">
              <p className="text-xs uppercase tracking-[0.2em] text-soft-cream/85">
                {siteData.brand.domain}
              </p>
              <p className="mt-1 text-sm text-white/80">
                {siteData.brand.tagline}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
