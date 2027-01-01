"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { siteData } from "@/data/siteData";

gsap.registerPlugin(ScrollTrigger);

export function IntroStory() {
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const sectionEl = sectionRef.current;
    if (!sectionEl) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const targets = sectionEl.querySelectorAll("[data-intro-reveal]");

      gsap.from(targets, {
        y: 26,
        opacity: 0,
        duration: 0.9,
        stagger: 0.14,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionEl,
          start: "top 78%",
          once: true,
        },
      });
    });

    return () => {
      mm.revert();
    };
  }, []);

  return (
    <section
      id="intro"
      ref={sectionRef}
      aria-labelledby="intro-heading"
      className="bg-white py-20 text-deep-green sm:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-12">
        {/* Eyebrow Row */}
        <div
          data-intro-reveal
          className="flex flex-wrap items-center gap-3"
        >
          <span aria-hidden="true" className="h-[2px] w-8 bg-gold" />
          <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-deep-green/80 sm:text-xs">
            {siteData.intro.eyebrow}
          </p>
          <span className="inline-flex items-center rounded-full bg-sun-yellow px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-[0.16em] text-deep-green">
            {siteData.intro.badge}
          </span>
        </div>

        {/* Editorial Headline with Inline Photos */}
        <h2
          id="intro-heading"
          data-intro-reveal
          className="mt-6 font-serif text-[2rem] font-normal leading-[1.32] tracking-[-0.01em] text-deep-green sm:mt-8 sm:text-5xl sm:leading-[1.26] lg:text-[3.5rem] lg:leading-[1.22]"
        >
          {siteData.intro.segments.map((segment, index) => {
            if (segment.type === "image" && segment.src) {
              return (
                <motion.span
                  key={`${segment.src}-${index}`}
                  whileHover={prefersReducedMotion ? undefined : { scale: 1.07 }}
                  transition={{ duration: 0.35, ease: "easeOut" }}
                  className="relative mx-1.5 inline-flex h-9 w-14 translate-y-[-0.1em] items-center overflow-hidden rounded-full bg-soft-cream align-middle ring-2 ring-soft-cream sm:mx-2 sm:h-12 sm:w-20 lg:mx-2.5 lg:h-14 lg:w-24"
                >
                  <Image
                    src={segment.src}
                    alt={segment.alt ?? ""}
                    fill
                    sizes="(max-width: 640px) 56px, 96px"
                    className="object-cover object-center"
                  />
                </motion.span>
              );
            }

            return <span key={`text-${index}`}>{segment.content}</span>;
          })}
        </h2>

        {/* Supporting Copy & Anchor CTA */}
        <div
          data-intro-reveal
          className="mt-10 flex flex-col items-start justify-between gap-6 border-t border-deep-green/12 pt-8 sm:mt-12 sm:flex-row sm:items-center"
        >
          <p className="max-w-xl text-sm font-light leading-relaxed text-deep-green/80 sm:text-base">
            {siteData.intro.body}
          </p>

          <motion.a
            href={siteData.intro.ctaHref}
            whileHover={prefersReducedMotion ? undefined : { y: -2 }}
            transition={{ duration: 0.25, ease: "easeOut" }}
            className="inline-flex min-h-11 shrink-0 items-center gap-3 rounded-full bg-logo-green px-7 text-xs font-medium uppercase tracking-[0.2em] text-white transition-colors duration-300 hover:bg-bright-green focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-logo-green"
          >
            <span>{siteData.intro.ctaLabel}</span>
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
    </section>
  );
}
