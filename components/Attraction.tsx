"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { siteData } from "@/data/siteData";

gsap.registerPlugin(ScrollTrigger);

export function Attraction() {
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const attraction = siteData.attraction;

  useEffect(() => {
    const sectionEl = sectionRef.current;
    if (!sectionEl) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const revealEls = sectionEl.querySelectorAll("[data-attraction-reveal]");
      const maskEl = sectionEl.querySelector("[data-attraction-mask]");
      const innerImgEl = sectionEl.querySelector(
        "[data-attraction-photo-inner]",
      );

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
      id="attraction"
      ref={sectionRef}
      aria-labelledby="attraction-heading"
      className="bg-[#37263A] py-20 text-white sm:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Editorial Details */}
          <div className="order-2 lg:order-1 lg:col-span-6">
            <div
              data-attraction-reveal
              className="flex flex-wrap items-center gap-3"
            >
              <span aria-hidden="true" className="h-[2px] w-8 bg-[#01BF63]" />
              <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#FDF5C6]/85 sm:text-xs">
                {attraction.eyebrow}
              </p>
              <span className="inline-flex items-center rounded-full bg-[#ECFF07] px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-[0.16em] text-[#0B131C]">
                {attraction.badge}
              </span>
            </div>

            <h2
              id="attraction-heading"
              data-attraction-reveal
              className="mt-4 font-serif text-4xl font-normal leading-[1.08] tracking-[-0.01em] text-white sm:text-5xl lg:text-[3.5rem]"
            >
              {attraction.title}
            </h2>

            <p
              data-attraction-reveal
              className="mt-5 max-w-xl text-sm font-light leading-relaxed text-[#FDF5C6]/85 sm:text-base"
            >
              {attraction.summary}
            </p>

            <dl
              data-attraction-reveal
              className="mt-8 divide-y divide-white/14 border-y border-white/14"
            >
              {attraction.details.map((detail) => (
                <div
                  key={detail.label}
                  className="flex flex-col gap-1 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
                >
                  <dt className="text-xs uppercase tracking-[0.16em] text-[#FDF5C6]/70">
                    {detail.label}
                  </dt>
                  <dd
                    className={`text-sm sm:text-right ${
                      detail.value === "To be confirmed"
                        ? "italic text-white/60"
                        : "font-medium text-white"
                    }`}
                  >
                    {detail.value}
                  </dd>
                </div>
              ))}
            </dl>

            <div data-attraction-reveal className="mt-9">
              <motion.a
                href={attraction.ctaHref}
                whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.99 }}
                transition={{ duration: 0.2, ease: "easeOut" }}
                className="inline-flex min-h-12 items-center justify-center gap-3 rounded-full bg-[#01BF63] px-7 text-xs font-medium uppercase tracking-[0.2em] text-[#0B131C] transition-colors duration-300 hover:bg-[#ECFF07] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ECFF07]"
              >
                <span>{attraction.ctaLabel}</span>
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
            </div>
          </div>

          {/* Right Column: Masked Reveal Photo */}
          <div className="order-1 lg:order-2 lg:col-span-6">
            <div
              data-attraction-mask
              className="overflow-hidden rounded-2xl bg-[#0B131C]/30 shadow-[0_28px_70px_-24px_rgba(11,19,28,0.65)]"
            >
              <div
                data-attraction-photo-inner
                className="will-change-transform"
              >
                <motion.div
                  whileHover={prefersReducedMotion ? undefined : { scale: 1.03 }}
                  transition={{ duration: 0.65, ease: "easeOut" }}
                  className="relative aspect-[4/3] w-full sm:aspect-[5/4]"
                >
                  <Image
                    src={attraction.image.src}
                    alt={attraction.image.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 48vw"
                    className="object-cover object-center"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B131C]/55 via-transparent to-transparent"
                  />
                  <span className="pointer-events-none absolute bottom-4 left-4 inline-flex items-center rounded-full bg-[#FDF5C6]/95 px-3.5 py-1 text-[10px] font-medium uppercase tracking-[0.18em] text-[#0B131C] backdrop-blur-sm sm:bottom-5 sm:left-5">
                    {attraction.image.caption}
                  </span>
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
