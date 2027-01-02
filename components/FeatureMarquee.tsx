"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { siteData } from "@/data/siteData";

export function FeatureMarquee() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackOneRef = useRef<HTMLDivElement>(null);
  const trackTwoRef = useRef<HTMLDivElement>(null);
  const tweensRef = useRef<gsap.core.Tween[]>([]);

  const marquee = siteData.featureMarquee;

  useEffect(() => {
    const sectionEl = sectionRef.current;
    const trackOne = trackOneRef.current;
    const trackTwo = trackTwoRef.current;
    if (!sectionEl || !trackOne || !trackTwo) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const tweenOne = gsap.to(trackOne, {
        xPercent: -50,
        duration: 42,
        ease: "none",
        repeat: -1,
      });

      const tweenTwo = gsap.fromTo(
        trackTwo,
        { xPercent: -50 },
        {
          xPercent: 0,
          duration: 48,
          ease: "none",
          repeat: -1,
        },
      );

      tweensRef.current = [tweenOne, tweenTwo];

      return () => {
        tweensRef.current = [];
      };
    });

    return () => {
      tweensRef.current = [];
      mm.revert();
    };
  }, []);

  const handleMouseEnter = () => {
    tweensRef.current.forEach((tween) => tween.timeScale(0.3));
  };

  const handleMouseLeave = () => {
    tweensRef.current.forEach((tween) => tween.timeScale(1));
  };

  return (
    <section
      id="features-strip"
      ref={sectionRef}
      aria-label="Villa features seen in photographs"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="overflow-hidden border-y border-deep-green/12 bg-soft-cream py-14 text-deep-green sm:py-20"
    >
      <div className="mx-auto mb-7 max-w-7xl px-5 sm:mb-9 sm:px-8 lg:px-12">
        <div className="flex items-center gap-3">
          <span aria-hidden="true" className="h-[2px] w-8 bg-gold" />
          <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-deep-green/80 sm:text-xs">
            {marquee.eyebrow}
          </p>
        </div>
      </div>

      {/* Motion-enabled continuous marquee rows */}
      <div className="space-y-4 motion-reduce:hidden sm:space-y-5">
        {/* Row 1: Leftward */}
        <div className="flex w-max">
          <div
            ref={trackOneRef}
            className="flex shrink-0 items-center will-change-transform"
          >
            {[0, 1].map((copyIndex) => (
              <div
                key={`row1-${copyIndex}`}
                aria-hidden={copyIndex === 1}
                className="flex shrink-0 items-center"
              >
                {marquee.rowOne.map((item) => (
                  <div
                    key={`r1-${copyIndex}-${item}`}
                    className="flex shrink-0 items-center"
                  >
                    <span className="px-5 font-serif text-3xl font-normal tracking-[-0.01em] text-deep-green sm:px-7 sm:text-4xl lg:text-5xl">
                      {item}
                    </span>
                    <span
                      aria-hidden="true"
                      className="h-2 w-2 shrink-0 rounded-full bg-gold"
                    />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Row 2: Rightward */}
        <div className="flex w-max">
          <div
            ref={trackTwoRef}
            className="flex shrink-0 items-center will-change-transform"
          >
            {[0, 1].map((copyIndex) => (
              <div
                key={`row2-${copyIndex}`}
                aria-hidden={copyIndex === 1}
                className="flex shrink-0 items-center"
              >
                {marquee.rowTwo.map((item) => (
                  <div
                    key={`r2-${copyIndex}-${item}`}
                    className="flex shrink-0 items-center"
                  >
                    <span className="px-5 font-serif text-3xl font-normal italic tracking-[-0.01em] text-logo-green sm:px-7 sm:text-4xl lg:text-5xl">
                      {item}
                    </span>
                    <span
                      aria-hidden="true"
                      className="inline-flex h-2 w-2 shrink-0 rounded-full bg-deep-green/35"
                    />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Reduced-Motion Static Fallback */}
      <div className="mx-auto hidden max-w-7xl flex-wrap items-center gap-3 px-5 motion-reduce:flex sm:px-8 lg:px-12">
        {[...marquee.rowOne, ...marquee.rowTwo].map((item) => (
          <span
            key={item}
            className="rounded-full border border-deep-green/15 bg-white px-4 py-1.5 font-serif text-xl text-deep-green"
          >
            {item}
          </span>
        ))}
      </div>
    </section>
  );
}
