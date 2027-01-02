"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { siteData } from "@/data/siteData";

gsap.registerPlugin(ScrollTrigger, SplitText);

export function DayTimeline() {
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);

  const timeline = siteData.dayTimeline;
  const activeMoment = timeline.moments[activeIndex] ?? timeline.moments[0];

  useEffect(() => {
    const sectionEl = sectionRef.current;
    const headlineEl = headlineRef.current;
    if (!sectionEl || !headlineEl) return;

    let isCancelled = false;
    let headlineSplit: SplitText | null = null;
    const mm = gsap.matchMedia();

    mm.add(
      {
        allowMotion: "(prefers-reduced-motion: no-preference)",
        isDesktop: "(min-width: 1024px)",
      },
      (context) => {
        const { allowMotion, isDesktop } = context.conditions ?? {};

        if (allowMotion) {
          const revealEls = sectionEl.querySelectorAll("[data-day-reveal]");
          const maskEl = sectionEl.querySelector("[data-day-mask]");

          gsap.from(revealEls, {
            y: 22,
            opacity: 0,
            duration: 0.9,
            stagger: 0.1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: sectionEl,
              start: "top 80%",
              once: true,
            },
          });

          if (maskEl) {
            gsap.fromTo(
              maskEl,
              { clipPath: "inset(100% 0% 0% 0%)" },
              {
                clipPath: "inset(0% 0% 0% 0%)",
                duration: 1.1,
                ease: "power3.out",
                scrollTrigger: {
                  trigger: maskEl,
                  start: "top 82%",
                  once: true,
                },
              },
            );
          }

          const runSplit = () => {
            if (isCancelled || !headlineRef.current) return;

            headlineSplit = SplitText.create(headlineRef.current, {
              type: "lines",
              mask: "lines",
            });

            gsap.from(headlineSplit.lines, {
              yPercent: 105,
              opacity: 0,
              duration: 0.95,
              stagger: 0.12,
              ease: "power3.out",
              scrollTrigger: {
                trigger: headlineRef.current,
                start: "top 85%",
                once: true,
              },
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

        // Scroll-linked active hour switching on desktop side-by-side layout
        if (isDesktop) {
          const stepEls =
            sectionEl.querySelectorAll<HTMLElement>("[data-day-step]");
          stepEls.forEach((stepEl, index) => {
            ScrollTrigger.create({
              trigger: stepEl,
              start: "top 58%",
              end: "bottom 42%",
              onEnter: () => setActiveIndex(index),
              onEnterBack: () => setActiveIndex(index),
            });
          });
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
      id="day-at-villa"
      ref={sectionRef}
      aria-labelledby="day-timeline-heading"
      className="border-t border-deep-green/12 bg-white py-20 text-deep-green sm:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Section Heading */}
        <div className="max-w-3xl">
          <div data-day-reveal className="flex flex-wrap items-center gap-3">
            <span aria-hidden="true" className="h-[2px] w-8 bg-gold" />
            <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-deep-green/80 sm:text-xs">
              {timeline.eyebrow}
            </p>
            <span className="inline-flex items-center rounded-full bg-sun-yellow px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-[0.16em] text-deep-green">
              {timeline.badge}
            </span>
          </div>

          <h2
            id="day-timeline-heading"
            ref={headlineRef}
            className="mt-4 font-serif text-4xl font-normal leading-[1.08] tracking-[-0.01em] text-deep-green sm:text-5xl lg:text-[3.5rem]"
          >
            {timeline.title}
          </h2>

          <p
            data-day-reveal
            className="mt-4 max-w-2xl text-sm font-light leading-relaxed text-deep-green/80 sm:text-base"
          >
            {timeline.subtitle}
          </p>
        </div>

        {/* Two-Column Layout: Sticky Crossfading Photo + Interactive Timeline */}
        <div className="mt-10 grid grid-cols-1 items-start gap-8 sm:mt-14 lg:grid-cols-12 lg:gap-14">
          {/* Crossfading Photo Column */}
          <div className="lg:col-span-6 lg:sticky lg:top-28">
            <div
              data-day-mask
              className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-soft-cream shadow-[0_24px_60px_-24px_rgba(2,78,19,0.22)] sm:aspect-[5/4]"
            >
              <AnimatePresence mode="sync" initial={false}>
                <motion.div
                  key={activeMoment.id}
                  initial={{ opacity: prefersReducedMotion ? 1 : 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: prefersReducedMotion ? 1 : 0 }}
                  transition={{
                    duration: prefersReducedMotion ? 0 : 0.65,
                    ease: "easeInOut",
                  }}
                  className="absolute inset-0"
                >
                  <Image
                    src={activeMoment.src}
                    alt={activeMoment.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 48vw"
                    className="object-cover object-center"
                  />
                </motion.div>
              </AnimatePresence>

              {/* Dark Scrim + Active Hour Overlay */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-deep-green/85 via-deep-green/15 to-transparent"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-3 p-5 sm:p-6">
                <div>
                  <span className="inline-flex items-center rounded-full bg-sun-yellow px-3 py-1 text-[11px] font-medium tabular-nums uppercase tracking-[0.16em] text-deep-green">
                    {activeMoment.time}
                  </span>
                  <p className="mt-2 font-serif text-2xl font-normal text-white sm:text-3xl">
                    {activeMoment.title}
                  </p>
                </div>
                <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-soft-cream/90">
                  {String(activeIndex + 1).padStart(2, "0")} /{" "}
                  {String(timeline.moments.length).padStart(2, "0")}
                </span>
              </div>
            </div>

            {/* Mobile Quick Hour Strip */}
            <div
              role="tablist"
              aria-label="Select time of day"
              className="mt-4 flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none] lg:hidden [&::-webkit-scrollbar]:hidden"
            >
              {timeline.moments.map((moment, index) => {
                const isActive = index === activeIndex;
                return (
                  <button
                    key={moment.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveIndex(index)}
                    className={`min-h-10 shrink-0 rounded-full px-4 text-xs font-medium tabular-nums tracking-[0.14em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-logo-green ${
                      isActive
                        ? "bg-logo-green text-white"
                        : "border border-deep-green/15 bg-soft-cream/60 text-deep-green hover:bg-soft-cream"
                    }`}
                  >
                    {moment.time}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Interactive Timeline Column (07:00 — 21:30) */}
          <div className="lg:col-span-6">
            <ol className="relative space-y-4 border-l border-deep-green/15 pl-6 sm:space-y-5 sm:pl-8">
              {timeline.moments.map((moment, index) => {
                const isActive = index === activeIndex;

                return (
                  <li key={moment.id} data-day-step className="relative">
                    {/* Timeline Marker Dot */}
                    <span
                      aria-hidden="true"
                      className={`absolute -left-[31px] top-6 flex h-3.5 w-3.5 items-center justify-center rounded-full border-2 transition-colors duration-300 sm:-left-[39px] ${
                        isActive
                          ? "border-deep-green bg-gold scale-110"
                          : "border-deep-green/30 bg-white"
                      }`}
                    />

                    <motion.button
                      type="button"
                      onClick={() => setActiveIndex(index)}
                      whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                      transition={{ duration: 0.25, ease: "easeOut" }}
                      aria-pressed={isActive}
                      className={`w-full rounded-2xl border p-5 text-left transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-logo-green sm:p-6 ${
                        isActive
                          ? "border-gold bg-soft-cream shadow-[0_16px_38px_-24px_rgba(2,78,19,0.28)]"
                          : "border-deep-green/12 bg-white hover:border-logo-green/40 hover:bg-soft-cream/40"
                      }`}
                    >
                      <div className="flex items-center justify-between gap-4">
                        <span
                          className={`font-serif text-2xl font-medium tabular-nums sm:text-3xl ${
                            isActive ? "text-deep-green" : "text-logo-green"
                          }`}
                        >
                          {moment.time}
                        </span>

                        {isActive && (
                          <span className="inline-flex items-center rounded-full bg-sun-yellow px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-[0.16em] text-deep-green">
                            Active
                          </span>
                        )}
                      </div>

                      <h3 className="mt-2 font-serif text-2xl font-normal text-deep-green sm:text-[1.65rem]">
                        {moment.title}
                      </h3>

                      <p className="mt-2 text-sm font-light leading-relaxed text-deep-green/80">
                        {moment.description}
                      </p>
                    </motion.button>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
