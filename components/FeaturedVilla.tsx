"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import { siteData } from "@/data/siteData";

export function FeaturedVilla() {
  const prefersReducedMotion = useReducedMotion();
  const villa = siteData.featuredVilla;

  return (
    <section
      id="villa"
      aria-labelledby="featured-villa-heading"
      className="bg-white py-20 text-[#14302C] sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Large Villa Photo */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.85,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="lg:col-span-6"
          >
            <div className="group relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-[#14302C]/5">
              <Image
                src={villa.image.src}
                alt={villa.image.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
              />
            </div>
          </motion.div>

          {/* Villa Summary & Details */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.85,
              delay: prefersReducedMotion ? 0 : 0.1,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="lg:col-span-6"
          >
            <div className="flex items-center gap-3">
              <span aria-hidden="true" className="h-px w-8 bg-[#8A6D2F]" />
              <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#8A6D2F] sm:text-xs">
                {villa.eyebrow}
              </p>
            </div>

            <h2
              id="featured-villa-heading"
              className="mt-4 font-serif text-4xl font-normal leading-[1.08] tracking-[-0.01em] text-[#14302C] sm:text-5xl"
            >
              {villa.name}
            </h2>

            <p className="mt-3 text-base font-normal text-[#14302C]/75 sm:text-lg">
              {villa.location}
            </p>

            {/* Primary Facts: Bedrooms & Rate */}
            <div className="mt-7 flex flex-wrap items-baseline gap-x-6 gap-y-2 border-y border-[#14302C]/12 py-5">
              <span className="font-serif text-2xl font-normal text-[#14302C] sm:text-[1.75rem]">
                {villa.price}
              </span>
              <span aria-hidden="true" className="h-1 w-1 rounded-full bg-[#8A6D2F]" />
              <span className="text-sm uppercase tracking-[0.18em] text-[#14302C]/80">
                {villa.bedrooms}
              </span>
            </div>

            {/* Structured Detail Rows */}
            <dl className="mt-6 divide-y divide-[#14302C]/10">
              {villa.details.map((detail) => (
                <div
                  key={detail.label}
                  className="flex flex-col gap-1 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
                >
                  <dt className="text-xs uppercase tracking-[0.16em] text-[#14302C]/60">
                    {detail.label}
                  </dt>
                  <dd
                    className={`text-sm sm:text-right ${
                      detail.value === "To be confirmed"
                        ? "italic text-[#14302C]/55"
                        : "font-medium text-[#14302C]"
                    }`}
                  >
                    {detail.value}
                  </dd>
                </div>
              ))}
            </dl>

            {/* CTA */}
            <div className="mt-9">
              <a
                href={villa.ctaHref}
                className="inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-[#14302C] px-8 text-xs font-medium uppercase tracking-[0.2em] text-white transition-colors duration-300 hover:bg-[#8A6D2F] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8A6D2F]"
              >
                <span>{villa.ctaLabel}</span>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="h-4 w-4 stroke-current"
                  fill="none"
                  strokeWidth={1.6}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M5 12h14m-5-5 5 5-5 5"
                  />
                </svg>
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
