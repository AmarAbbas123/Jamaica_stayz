"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { siteData } from "@/data/siteData";

gsap.registerPlugin(ScrollTrigger, SplitText);

function FieldIcon({ type }: { type: "location" | "calendar" }) {
  if (type === "location") {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        className="h-4 w-4 shrink-0 text-[#01BF63]"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.8}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 21s-6-5.686-6-10a6 6 0 1 1 12 0c0 4.314-6 10-6 10Z"
        />
        <circle cx="12" cy="11" r="2.2" />
      </svg>
    );
  }

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className="h-4 w-4 shrink-0 text-[#01BF63]"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
    >
      <rect x="3.5" y="5.5" width="17" height="15" rx="2" />
      <path strokeLinecap="round" d="M8 3.5v4M16 3.5v4M3.5 10.5h17" />
    </svg>
  );
}

function getAtmosphereStageLabel(value: number): string {
  const match = siteData.hero.atmosphereSlider.stages.find(
    (stage) => value <= stage.max,
  );
  return (
    match?.label ??
    siteData.hero.atmosphereSlider.stages[
      siteData.hero.atmosphereSlider.stages.length - 1
    ].label
  );
}

export function Hero() {
  const prefersReducedMotion = useReducedMotion();
  const [atmosphere, setAtmosphere] = useState(18);
  const sectionRef = useRef<HTMLElement>(null);
  const parallaxRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);

  const progress = atmosphere / 100;
  const stageLabel = getAtmosphereStageLabel(atmosphere);

  useEffect(() => {
    const sectionEl = sectionRef.current;
    const parallaxEl = parallaxRef.current;
    const headlineEl = headlineRef.current;

    if (!sectionEl || !parallaxEl || !headlineEl) return;

    let isCancelled = false;
    let headlineSplit: SplitText | null = null;

    const mm = gsap.matchMedia();

    mm.add(
      {
        allowMotion: "(prefers-reduced-motion: no-preference)",
        isDesktop:
          "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
      },
      (context) => {
        const { allowMotion, isDesktop } = context.conditions ?? {};

        // Desktop-only subtle scroll parallax (disabled on phones & reduced motion)
        if (isDesktop) {
          gsap.fromTo(
            parallaxEl,
            { yPercent: -4 },
            {
              yPercent: 6,
              ease: "none",
              scrollTrigger: {
                trigger: sectionEl,
                start: "top top",
                end: "bottom top",
                scrub: true,
              },
            },
          );
        }

        // Line-by-line headline reveal on load once fonts are ready
        if (allowMotion) {
          const runSplit = () => {
            if (isCancelled || !headlineRef.current) return;

            headlineSplit = SplitText.create(headlineRef.current, {
              type: "lines",
              mask: "lines",
            });

            gsap.from(headlineSplit.lines, {
              yPercent: 110,
              opacity: 0,
              duration: 1.05,
              stagger: 0.14,
              ease: "power3.out",
              onComplete: () => {
                headlineSplit?.revert();
                headlineSplit = null;
              },
            });
          };

          if (document.fonts && document.fonts.ready) {
            document.fonts.ready.then(runSplit);
          } else {
            runSplit();
          }
        }

        return () => {
          headlineSplit?.revert();
          headlineSplit = null;
        };
      },
    );

    return () => {
      isCancelled = true;
      headlineSplit?.revert();
      mm.revert();
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Hero"
      className="relative flex min-h-[100svh] w-full flex-col justify-end overflow-hidden bg-[#37263A] text-white"
    >
      {/* Background Villa Photo: GSAP Parallax Outer + Motion Slow Zoom Inner */}
      <div
        ref={parallaxRef}
        className="pointer-events-none absolute -inset-y-[12%] inset-x-0 will-change-transform"
      >
        <motion.div
          initial={{ scale: 1 }}
          animate={{ scale: prefersReducedMotion ? 1 : 1.06 }}
          transition={{
            duration: prefersReducedMotion ? 0 : 18,
            ease: "easeOut",
          }}
          className="relative h-full w-full will-change-transform"
        >
          <Image
            src={siteData.hero.image.src}
            alt={siteData.hero.image.alt}
            fill
            preload
            fetchPriority="high"
            sizes="100vw"
            className="object-cover object-center"
          />
        </motion.div>
      </div>

      {/* Base Contrast Scrim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0B131C]/45 via-transparent to-[#0B131C]/65"
      />

      {/* Morning Overlay (fades out as slider moves toward sunset) */}
      <div
        aria-hidden="true"
        style={{
          opacity: 1 - progress,
          background:
            "linear-gradient(180deg, rgba(253, 245, 198, 0.24) 0%, rgba(1, 191, 99, 0.06) 45%, rgba(11, 19, 28, 0.62) 100%)",
        }}
        className="pointer-events-none absolute inset-0 transition-opacity duration-150 ease-out"
      />

      {/* Sunset Overlay (builds warm golden-yellow & plum glow as slider increases) */}
      <div
        aria-hidden="true"
        style={{
          opacity: progress,
          background:
            "radial-gradient(circle at 75% 32%, rgba(236, 255, 7, 0.22), transparent 55%), linear-gradient(180deg, rgba(55, 38, 58, 0.68) 0%, rgba(236, 255, 7, 0.14) 48%, rgba(55, 38, 58, 0.9) 100%)",
        }}
        className="pointer-events-none absolute inset-0 transition-opacity duration-150 ease-out"
      />

      {/* Hero Foreground Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col px-5 pb-8 pt-28 sm:px-8 sm:pb-12 sm:pt-32 lg:px-12 lg:pb-14">
        <div className="max-w-3xl">
          <div className="flex items-center gap-3">
            <span aria-hidden="true" className="h-[2px] w-8 bg-[#ECFF07]" />
            <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#FDF5C6] sm:text-xs">
              {siteData.hero.eyebrow}
            </p>
          </div>

          <h1
            ref={headlineRef}
            className="mt-4 font-serif text-[2.5rem] font-normal leading-[1.06] tracking-[-0.01em] text-white sm:mt-5 sm:text-5xl md:text-6xl lg:text-[4.25rem]"
          >
            {siteData.hero.headline}
          </h1>

          <p className="mt-4 max-w-xl text-sm font-light leading-relaxed text-[#FDF5C6]/90 sm:mt-5 sm:text-base md:text-[1.0625rem]">
            {siteData.hero.subtitle}
          </p>
        </div>

        {/* Display-Only Date Search Bar */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: prefersReducedMotion ? 0 : 0.9,
            delay: prefersReducedMotion ? 0 : 0.16,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="mt-8 w-full max-w-4xl sm:mt-10"
        >
          <div
            role="search"
            aria-label="Stay dates preview"
            className="rounded-2xl border border-white/60 bg-white/95 p-2 text-[#0B131C] shadow-[0_24px_60px_-15px_rgba(11,19,28,0.45)] backdrop-blur-md lg:rounded-full lg:p-2"
          >
            <div className="grid grid-cols-1 divide-y divide-[#0B131C]/10 sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-[1.45fr_1fr_1fr_auto] lg:items-center lg:divide-x lg:divide-[#0B131C]/12">
              {siteData.hero.searchBar.fields.map((field, index) => (
                <div
                  key={field.id}
                  className={`flex items-start gap-3 px-4 py-3 sm:py-3.5 lg:px-5 ${
                    index === 0
                      ? "sm:col-span-2 sm:border-b sm:border-[#0B131C]/10 lg:col-span-1 lg:border-b-0"
                      : ""
                  } ${
                    index === 1
                      ? "sm:border-r sm:border-[#0B131C]/10 lg:border-r-0"
                      : ""
                  }`}
                >
                  <div className="mt-0.5">
                    <FieldIcon type={field.icon} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <span className="block text-[10px] font-medium uppercase tracking-[0.18em] text-[#0B131C]/60">
                      {field.label}
                    </span>
                    <span className="mt-0.5 block truncate text-sm font-normal text-[#0B131C] sm:text-[15px]">
                      {field.placeholder}
                    </span>
                  </div>
                </div>
              ))}

              <div className="pt-2 sm:col-span-2 sm:px-2 sm:pb-1 sm:pt-2 lg:col-span-1 lg:p-0 lg:pl-3">
                <motion.button
                  type="button"
                  whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.99 }}
                  transition={{ duration: 0.2, ease: "easeOut" }}
                  aria-label={`${siteData.hero.searchBar.ctaLabel} (visual preview)`}
                  className="inline-flex min-h-12 w-full items-center justify-center rounded-xl bg-[#01BF63] px-7 text-xs font-medium uppercase tracking-[0.2em] text-[#0B131C] transition-colors duration-300 hover:bg-[#ECFF07] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#01BF63] lg:w-auto lg:rounded-full"
                >
                  {siteData.hero.searchBar.ctaLabel}
                </motion.button>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Morning-to-Sunset Interactive Atmosphere Slider */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: prefersReducedMotion ? 0 : 0.9,
            delay: prefersReducedMotion ? 0 : 0.26,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="mt-5 w-full max-w-4xl"
        >
          <div className="flex flex-col gap-3 rounded-2xl border border-white/20 bg-[#37263A]/65 px-4 py-3.5 backdrop-blur-md sm:flex-row sm:items-center sm:justify-between sm:gap-5 sm:rounded-full sm:px-6 sm:py-3">
            <div className="flex items-center justify-between gap-3 sm:justify-start">
              <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#FDF5C6]/85">
                {siteData.hero.atmosphereSlider.label}
              </span>
              <span className="inline-flex items-center rounded-full bg-[#ECFF07] px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-[0.14em] text-[#0B131C]">
                {stageLabel}
              </span>
            </div>

            <div className="flex flex-1 items-center gap-3 sm:max-w-md">
              <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.14em] text-[#FDF5C6]">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="h-3.5 w-3.5 text-[#FDF5C6]"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.8}
                >
                  <circle cx="12" cy="12" r="4" />
                  <path
                    strokeLinecap="round"
                    d="M12 3v2m0 14v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M3 12h2m14 0h2M4.93 19.07l1.41-1.41m11.32-11.32 1.41-1.41"
                  />
                </svg>
                <span>{siteData.hero.atmosphereSlider.morningLabel}</span>
              </span>

              <div className="relative flex h-8 flex-1 items-center">
                <div
                  aria-hidden="true"
                  className="h-1.5 w-full overflow-hidden rounded-full bg-white/20"
                >
                  <div
                    style={{ width: `${atmosphere}%` }}
                    className="h-full rounded-full bg-gradient-to-r from-[#FDF5C6] via-[#01BF63] to-[#ECFF07]"
                  />
                </div>
                <div
                  aria-hidden="true"
                  style={{ left: `calc(${atmosphere}% - 9px)` }}
                  className="pointer-events-none absolute flex h-[18px] w-[18px] items-center justify-center rounded-full border-2 border-[#0B131C] bg-[#ECFF07] shadow-md"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#0B131C]" />
                </div>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={atmosphere}
                  onChange={(event) => setAtmosphere(Number(event.target.value))}
                  aria-label="Shift hero lighting overlay from morning to sunset"
                  aria-valuetext={`${atmosphere}% — ${stageLabel}`}
                  className="absolute inset-0 h-full w-full cursor-grab opacity-0 active:cursor-grabbing"
                />
              </div>

              <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.14em] text-[#ECFF07]">
                <span>{siteData.hero.atmosphereSlider.sunsetLabel}</span>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="h-3.5 w-3.5 text-[#ECFF07]"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={1.8}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M17 18a5 5 0 0 0-10 0M12 9V5m-6.36 6.64 1.41 1.41M2 18h20M18.36 11.64l-1.41 1.41"
                  />
                </svg>
              </span>
            </div>
          </div>
        </motion.div>

        {/* Subtle Bottom Scroll Hint */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{
            duration: prefersReducedMotion ? 0 : 0.9,
            delay: prefersReducedMotion ? 0 : 0.34,
          }}
          className="mt-7 hidden items-center justify-between border-t border-white/15 pt-4 sm:flex"
        >
          <span className="text-[11px] uppercase tracking-[0.22em] text-white/75">
            {siteData.brand.name} · {siteData.featuredVilla.location}
          </span>
          <span className="inline-flex items-center gap-2.5 text-[11px] uppercase tracking-[0.22em] text-[#FDF5C6]/85">
            <span>{siteData.hero.scrollHint}</span>
            <span aria-hidden="true" className="h-[2px] w-6 bg-[#01BF63]" />
          </span>
        </motion.div>
      </div>
    </section>
  );
}
