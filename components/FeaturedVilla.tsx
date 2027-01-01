"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { siteData } from "@/data/siteData";

gsap.registerPlugin(ScrollTrigger);

export function FeaturedVilla() {
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const villa = siteData.featuredVilla;

  useEffect(() => {
    const sectionEl = sectionRef.current;
    if (!sectionEl) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const revealEls = sectionEl.querySelectorAll("[data-villa-reveal]");
      const maskEl = sectionEl.querySelector("[data-villa-mask]");
      const innerImgEl = sectionEl.querySelector("[data-villa-photo-inner]");

      gsap.from(revealEls, {
        y: 26,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionEl,
          start: "top 78%",
          once: true,
        },
      });

      if (maskEl) {
        gsap.fromTo(
          maskEl,
          { clipPath: "inset(100% 0% 0% 0%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1.15,
            ease: "power3.out",
            scrollTrigger: {
              trigger: maskEl,
              start: "top 82%",
              once: true,
            },
          },
        );
      }

      if (innerImgEl) {
        gsap.fromTo(
          innerImgEl,
          { scale: 1.08 },
          {
            scale: 1,
            duration: 1.25,
            ease: "power3.out",
            scrollTrigger: {
              trigger: maskEl ?? innerImgEl,
              start: "top 82%",
              once: true,
            },
          },
        );
      }
    });

    return () => {
      mm.revert();
    };
  }, []);

  return (
    <section
      id="villa"
      ref={sectionRef}
      aria-labelledby="featured-villa-heading"
      className="bg-soft-cream py-20 text-deep-green sm:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div data-villa-reveal className="max-w-3xl">
          <div className="flex flex-wrap items-center gap-3">
            <span aria-hidden="true" className="h-[2px] w-8 bg-gold" />
            <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-deep-green/80 sm:text-xs">
              {villa.eyebrow}
            </p>
            <span className="inline-flex items-center rounded-full bg-sun-yellow px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-[0.16em] text-deep-green">
              {villa.badge}
            </span>
          </div>

          <h2
            id="featured-villa-heading"
            className="mt-4 font-serif text-4xl font-normal leading-[1.08] tracking-[-0.01em] text-deep-green sm:text-5xl lg:text-[3.5rem]"
          >
            {villa.name}
          </h2>

          <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-deep-green/85 sm:text-base">
            <span>{villa.location}</span>
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-gold"
            />
            <span>{villa.bedrooms}</span>
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-gold"
            />
            <span className="font-medium text-deep-green">{villa.price}</span>
          </div>
        </div>

        {/* Two-Column Editorial Layout: Villa Photo + Specs Left / Booking Card Right */}
        <div className="mt-10 grid grid-cols-1 items-start gap-10 sm:mt-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Masked Reveal Photo + Factual Details */}
          <div className="lg:col-span-7">
            <div
              data-villa-mask
              className="overflow-hidden rounded-2xl bg-deep-green/10 shadow-[0_24px_60px_-24px_rgba(2,78,19,0.22)]"
            >
              <div data-villa-photo-inner className="will-change-transform">
                <motion.div
                  whileHover={prefersReducedMotion ? undefined : { scale: 1.03 }}
                  transition={{ duration: 0.65, ease: "easeOut" }}
                  className="relative aspect-[4/3] w-full sm:aspect-[16/11]"
                >
                  <Image
                    src={villa.image.src}
                    alt={villa.image.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 58vw"
                    className="object-cover object-center"
                  />
                </motion.div>
              </div>
            </div>

            {/* Property Fact Table */}
            <dl
              data-villa-reveal
              className="mt-8 divide-y divide-deep-green/14 border-y border-deep-green/14"
            >
              {villa.details.map((detail) => (
                <div
                  key={detail.label}
                  className="flex flex-col gap-1 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
                >
                  <dt className="text-xs uppercase tracking-[0.16em] text-deep-green/70">
                    {detail.label}
                  </dt>
                  <dd
                    className={`text-sm sm:text-right ${
                      detail.value === "To be confirmed"
                        ? "italic text-deep-green/60"
                        : "font-medium text-deep-green"
                    }`}
                  >
                    {detail.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Right Column: Display-Only Booking Card */}
          <div data-villa-reveal className="lg:col-span-5 lg:sticky lg:top-28">
            <motion.div
              whileHover={prefersReducedMotion ? undefined : { y: -4 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="rounded-3xl border border-deep-green/12 bg-white p-6 text-deep-green shadow-[0_24px_60px_-20px_rgba(2,78,19,0.16)] sm:p-8"
            >
              <div className="flex items-start justify-between gap-4 border-b border-deep-green/12 pb-5">
                <div>
                  <div className="flex items-baseline gap-2">
                    <span className="font-serif text-3xl font-medium text-deep-green sm:text-4xl">
                      {villa.rateAmount}
                    </span>
                    <span className="text-sm text-deep-green/70">
                      {villa.rateUnit}
                    </span>
                  </div>
                  <p className="mt-1 text-xs tracking-[0.04em] text-deep-green/75">
                    {villa.bookingCard.subtitle}
                  </p>
                </div>

                <span className="inline-flex shrink-0 items-center rounded-full bg-sun-yellow px-3 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-deep-green">
                  {villa.bookingCard.badge}
                </span>
              </div>

              {/* Display-Only Date & Guest Fields */}
              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {villa.bookingCard.fields.map((field, index) => (
                  <div
                    key={field.label}
                    className={`rounded-2xl border border-deep-green/12 bg-soft-cream/55 px-4 py-3 ${
                      index === 2 ? "sm:col-span-2" : ""
                    }`}
                  >
                    <span className="block text-[10px] font-medium uppercase tracking-[0.18em] text-deep-green/65">
                      {field.label}
                    </span>
                    <span
                      className={`mt-1 block text-sm ${
                        field.muted
                          ? "italic text-deep-green/65"
                          : "font-medium text-deep-green"
                      }`}
                    >
                      {field.value}
                    </span>
                  </div>
                ))}
              </div>

              {/* Rate Breakdown Preview */}
              <dl className="mt-6 space-y-3 border-t border-deep-green/12 pt-5">
                {villa.bookingCard.summaryRows.map((row) => (
                  <div
                    key={row.label}
                    className="flex items-center justify-between gap-4 text-sm"
                  >
                    <dt className="text-deep-green/75">{row.label}</dt>
                    <dd
                      className={
                        row.muted
                          ? "italic text-deep-green/60"
                          : "font-medium text-deep-green"
                      }
                    >
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>

              {/* Action Buttons */}
              <div className="mt-7 flex flex-col gap-3">
                <motion.a
                  href={villa.bookingCard.buttonHref}
                  whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.99 }}
                  transition={{ duration: 0.2, ease: "easeOut" }}
                  className="inline-flex min-h-12 w-full items-center justify-center gap-3 rounded-full bg-logo-green px-6 text-xs font-medium uppercase tracking-[0.2em] text-white transition-colors duration-300 hover:bg-bright-green focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-logo-green"
                >
                  <span>{villa.bookingCard.buttonLabel}</span>
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 24 24"
                    className="h-4 w-4 stroke-current"
                    fill="none"
                    strokeWidth={1.8}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 12h14m-5-5 5 5-5 5"
                    />
                  </svg>
                </motion.a>

                <a
                  href={villa.ctaHref}
                  className="inline-flex min-h-11 w-full items-center justify-center rounded-full border border-logo-green/35 px-6 text-xs font-medium uppercase tracking-[0.18em] text-logo-green transition-colors duration-300 hover:border-bright-green hover:bg-logo-green/5 hover:text-bright-green focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-logo-green"
                >
                  {villa.ctaLabel}
                </a>
              </div>

              <p className="mt-5 text-center text-xs leading-relaxed text-deep-green/65">
                {villa.bookingCard.note}
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
