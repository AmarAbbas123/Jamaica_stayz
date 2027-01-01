"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { siteData } from "@/data/siteData";

gsap.registerPlugin(ScrollTrigger, SplitText);

interface SkyKeyframe {
  minutes: number;
  skyTop: [number, number, number, number];
  skyMid: [number, number, number, number];
  skyBottom: [number, number, number, number];
  tint: [number, number, number, number];
  brightness: number;
  saturate: number;
  contrast: number;
  sepia: number;
}

const SKY_KEYFRAMES: SkyKeyframe[] = [
  {
    // 06:00 — Dawn (Soft cream horizon over Deep green mist)
    minutes: 360,
    skyTop: [2, 78, 19, 0.45],
    skyMid: [252, 247, 201, 0.3],
    skyBottom: [2, 78, 19, 0.72],
    tint: [252, 247, 201, 0.14],
    brightness: 0.92,
    saturate: 0.94,
    contrast: 1.0,
    sepia: 0.06,
  },
  {
    // 09:00 — Crisp Morning (Logo green + Soft cream)
    minutes: 540,
    skyTop: [2, 99, 16, 0.14],
    skyMid: [252, 247, 201, 0.18],
    skyBottom: [2, 78, 19, 0.58],
    tint: [252, 247, 201, 0.06],
    brightness: 1.03,
    saturate: 1.05,
    contrast: 1.02,
    sepia: 0,
  },
  {
    // 13:00 — Midday Sun (Bright tropical light)
    minutes: 780,
    skyTop: [2, 99, 16, 0.08],
    skyMid: [253, 247, 3, 0.09],
    skyBottom: [2, 78, 19, 0.54],
    tint: [253, 247, 3, 0.04],
    brightness: 1.06,
    saturate: 1.08,
    contrast: 1.04,
    sepia: 0,
  },
  {
    // 18:00 — Golden Sunset (Gold horizon + Deep green twilight)
    minutes: 1080,
    skyTop: [2, 78, 19, 0.62],
    skyMid: [253, 200, 2, 0.32],
    skyBottom: [2, 78, 19, 0.86],
    tint: [253, 200, 2, 0.18],
    brightness: 0.92,
    saturate: 1.22,
    contrast: 1.05,
    sepia: 0.22,
  },
  {
    // 20:00 — Dusk
    minutes: 1200,
    skyTop: [2, 78, 19, 0.82],
    skyMid: [2, 78, 19, 0.58],
    skyBottom: [2, 78, 19, 0.92],
    tint: [2, 78, 19, 0.36],
    brightness: 0.72,
    saturate: 0.88,
    contrast: 1.06,
    sepia: 0.06,
  },
  {
    // 23:00 — Island Night
    minutes: 1380,
    skyTop: [2, 78, 19, 0.92],
    skyMid: [2, 78, 19, 0.8],
    skyBottom: [2, 78, 19, 0.96],
    tint: [2, 78, 19, 0.5],
    brightness: 0.56,
    saturate: 0.76,
    contrast: 1.1,
    sepia: 0,
  },
];

function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function lerpRgba(
  c1: [number, number, number, number],
  c2: [number, number, number, number],
  t: number,
): string {
  const r = Math.round(lerp(c1[0], c2[0], t));
  const g = Math.round(lerp(c1[1], c2[1], t));
  const b = Math.round(lerp(c1[2], c2[2], t));
  const a = lerp(c1[3], c2[3], t).toFixed(3);
  return `rgba(${r}, ${g}, ${b}, ${a})`;
}

function getSkyState(minutes: number) {
  let start = SKY_KEYFRAMES[0];
  let end = SKY_KEYFRAMES[SKY_KEYFRAMES.length - 1];

  for (let i = 0; i < SKY_KEYFRAMES.length - 1; i += 1) {
    if (
      minutes >= SKY_KEYFRAMES[i].minutes &&
      minutes <= SKY_KEYFRAMES[i + 1].minutes
    ) {
      start = SKY_KEYFRAMES[i];
      end = SKY_KEYFRAMES[i + 1];
      break;
    }
  }

  const span = Math.max(1, end.minutes - start.minutes);
  const t = Math.min(1, Math.max(0, (minutes - start.minutes) / span));

  const skyTop = lerpRgba(start.skyTop, end.skyTop, t);
  const skyMid = lerpRgba(start.skyMid, end.skyMid, t);
  const skyBottom = lerpRgba(start.skyBottom, end.skyBottom, t);
  const photoTint = lerpRgba(start.tint, end.tint, t);

  const brightness = lerp(start.brightness, end.brightness, t).toFixed(3);
  const saturate = lerp(start.saturate, end.saturate, t).toFixed(3);
  const contrast = lerp(start.contrast, end.contrast, t).toFixed(3);
  const sepia = lerp(start.sepia, end.sepia, t).toFixed(3);

  // Sun arc from 06:00 (360) to 19:00 (1140), dipping below horizon afterwards
  const sunArcProgress = Math.min(1, Math.max(0, (minutes - 360) / (1140 - 360)));
  const sunX = 12 + sunArcProgress * 76;
  const baseSunY = 66 - Math.sin(sunArcProgress * Math.PI) * 50;
  const postSunsetDip =
    minutes > 1140 ? ((minutes - 1140) / (1380 - 1140)) * 22 : 0;
  const sunY = baseSunY + postSunsetDip;

  let sunOpacity = 1;
  if (minutes < 420) {
    sunOpacity = 0.72 + ((minutes - 360) / 60) * 0.28;
  } else if (minutes > 1110) {
    sunOpacity = Math.max(0, 1 - (minutes - 1110) / 90);
  }

  const nightOpacity =
    minutes > 1160 ? Math.min(1, (minutes - 1160) / 140) : 0;

  return {
    skyGradient: `linear-gradient(180deg, ${skyTop} 0%, ${skyMid} 48%, ${skyBottom} 100%)`,
    photoTint,
    photoFilter: `brightness(${brightness}) saturate(${saturate}) contrast(${contrast}) sepia(${sepia})`,
    sunX,
    sunY,
    sunOpacity,
    nightOpacity,
  };
}

function formatTime24(minutes: number): string {
  const hrs = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return `${String(hrs).padStart(2, "0")}:${String(mins).padStart(2, "0")}`;
}

function getPeriodLabel(minutes: number): string {
  const match = siteData.hero.skySlider.periods.find(
    (period) => minutes <= period.maxMinutes,
  );
  return (
    match?.label ??
    siteData.hero.skySlider.periods[siteData.hero.skySlider.periods.length - 1]
      .label
  );
}

export function Hero() {
  const prefersReducedMotion = useReducedMotion();
  const sliderConfig = siteData.hero.skySlider;
  const [minutes, setMinutes] = useState<number>(sliderConfig.defaultMinutes);

  const sectionRef = useRef<HTMLElement>(null);
  const photoMaskRef = useRef<HTMLDivElement>(null);
  const parallaxRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const isPointerDraggingRef = useRef(false);

  const sky = getSkyState(minutes);
  const timeLabel = formatTime24(minutes);
  const periodLabel = getPeriodLabel(minutes);
  const sliderPercent =
    ((minutes - sliderConfig.minMinutes) /
      (sliderConfig.maxMinutes - sliderConfig.minMinutes)) *
    100;

  useEffect(() => {
    const sectionEl = sectionRef.current;
    const photoMaskEl = photoMaskRef.current;
    const parallaxEl = parallaxRef.current;
    const headlineEl = headlineRef.current;

    if (!sectionEl || !photoMaskEl || !parallaxEl || !headlineEl) return;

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

        // Soft photo wipe reveal on load
        if (allowMotion) {
          gsap.fromTo(
            photoMaskEl,
            { clipPath: "inset(4% 0% 0% 0%)", opacity: 0.85 },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              opacity: 1,
              duration: 1.25,
              ease: "power3.out",
            },
          );
        }

        // Desktop-only subtle scroll parallax (turned off on phones & reduced motion)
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

  const updateMinutesFromClientX = (clientX: number) => {
    const track = trackRef.current;
    if (!track) return;

    const rect = track.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
    const rawMinutes =
      sliderConfig.minMinutes +
      ratio * (sliderConfig.maxMinutes - sliderConfig.minMinutes);
    const snapped =
      Math.round(rawMinutes / sliderConfig.stepMinutes) *
      sliderConfig.stepMinutes;
    setMinutes(
      Math.min(sliderConfig.maxMinutes, Math.max(sliderConfig.minMinutes, snapped)),
    );
  };

  const handleTrackPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    isPointerDraggingRef.current = true;
    event.currentTarget.setPointerCapture(event.pointerId);
    updateMinutesFromClientX(event.clientX);
  };

  const handleTrackPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!isPointerDraggingRef.current) return;
    updateMinutesFromClientX(event.clientX);
  };

  const stopTrackDragging = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!isPointerDraggingRef.current) return;
    isPointerDraggingRef.current = false;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
  };

  return (
    <section
      ref={sectionRef}
      aria-label="Hero"
      className="relative flex min-h-[100svh] w-full flex-col justify-end overflow-hidden bg-deep-green text-white"
    >
      {/* Background Photo with Soft Wipe + Desktop Parallax + Dynamic Photo Tint */}
      <div ref={photoMaskRef} className="pointer-events-none absolute inset-0">
        <div
          ref={parallaxRef}
          className="absolute -inset-y-[12%] inset-x-0 will-change-transform"
        >
          <div
            style={{ filter: sky.photoFilter }}
            className="relative h-full w-full transition-[filter] duration-150 ease-out"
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
          </div>
        </div>
      </div>

      {/* Dynamic Photo Tint Layer */}
      <div
        aria-hidden="true"
        style={{ backgroundColor: sky.photoTint }}
        className="pointer-events-none absolute inset-0 mix-blend-multiply transition-colors duration-150 ease-out"
      />

      {/* Dynamic Sun / Celestial Arc */}
      <div
        aria-hidden="true"
        style={{
          left: `${sky.sunX}%`,
          top: `${sky.sunY}%`,
          opacity: sky.sunOpacity,
        }}
        className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2"
      >
        {/* Outer Warm Halo */}
        <div
          className="h-56 w-56 rounded-full blur-2xl sm:h-72 sm:w-72"
          style={{
            background:
              "radial-gradient(circle, rgba(253, 200, 2, 0.45) 0%, rgba(252, 247, 201, 0.24) 45%, transparent 72%)",
          }}
        />
        {/* Crisp Sun Disc */}
        <div
          className="absolute left-1/2 top-1/2 h-11 w-11 -translate-x-1/2 -translate-y-1/2 rounded-full shadow-[0_0_40px_rgba(253,247,3,0.75)] sm:h-14 sm:w-14"
          style={{
            background:
              "radial-gradient(circle at 35% 35%, var(--brand-white) 0%, var(--brand-soft-cream) 42%, var(--brand-sun-yellow) 78%, var(--brand-gold) 100%)",
          }}
        />
      </div>

      {/* Night Glow (19:20–23:00) */}
      <div
        aria-hidden="true"
        style={{ opacity: sky.nightOpacity }}
        className="pointer-events-none absolute right-[16%] top-[18%] transition-opacity duration-300"
      >
        <div
          className="h-44 w-44 rounded-full blur-2xl"
          style={{
            background:
              "radial-gradient(circle, rgba(252, 247, 201, 0.24) 0%, rgba(2, 99, 16, 0.12) 45%, transparent 70%)",
          }}
        />
        <div className="absolute left-1/2 top-1/2 h-9 w-9 -translate-x-1/2 -translate-y-1/2 rounded-full bg-soft-cream/85 shadow-[0_0_24px_rgba(252,247,201,0.55)]" />
      </div>

      {/* Dynamic Sky Gradient Overlay */}
      <div
        aria-hidden="true"
        style={{ background: sky.skyGradient }}
        className="pointer-events-none absolute inset-0"
      />

      {/* Base Contrast Scrim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-deep-green/35 via-transparent to-deep-green/75"
      />

      {/* Foreground Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col px-5 pb-8 pt-28 sm:px-8 sm:pb-12 sm:pt-32 lg:px-12 lg:pb-14">
        <div className="max-w-4xl">
          <div className="flex items-center gap-3">
            <span aria-hidden="true" className="h-[2px] w-8 bg-gold" />
            <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-soft-cream sm:text-xs">
              {siteData.hero.eyebrow}
            </p>
          </div>

          <h1
            ref={headlineRef}
            className="mt-4 font-serif text-[3rem] font-normal leading-[0.98] tracking-[-0.02em] text-white sm:mt-5 sm:text-6xl md:text-7xl lg:text-[5.25rem] xl:text-[5.75rem]"
          >
            {siteData.hero.headline}
          </h1>

          <p className="mt-5 max-w-xl text-sm font-light leading-relaxed text-soft-cream/95 sm:mt-6 sm:text-base md:text-lg">
            {siteData.hero.subtitle}
          </p>
        </div>

        {/* "Drag the sky" Interactive Slider (06:00 — 23:00) */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: prefersReducedMotion ? 0 : 0.85,
            delay: prefersReducedMotion ? 0 : 0.2,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="mt-9 w-full sm:mt-12"
        >
          <div className="rounded-3xl border border-white/20 bg-deep-green/80 p-4 shadow-[0_24px_60px_-20px_rgba(2,78,19,0.65)] backdrop-blur-md sm:px-7 sm:py-5">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:gap-8">
              {/* Left Readout: Prompt + Live Time + Period Badge */}
              <div className="flex flex-wrap items-center justify-between gap-4 lg:min-w-[270px] lg:justify-start">
                <div>
                  <span className="block text-[10px] font-medium uppercase tracking-[0.22em] text-soft-cream/85">
                    {sliderConfig.promptLabel}
                  </span>
                  <div className="mt-1 flex items-center gap-3">
                    <span
                      aria-live="polite"
                      className="font-serif text-3xl font-normal tabular-nums leading-none text-white sm:text-4xl"
                    >
                      {timeLabel}
                    </span>
                    <span className="inline-flex items-center rounded-full bg-sun-yellow px-3 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-deep-green">
                      {periodLabel}
                    </span>
                  </div>
                </div>
              </div>

              {/* Right Track: Pointer Drag + Touch Swipe + Keyboard Range */}
              <div className="flex-1">
                <div
                  ref={trackRef}
                  onPointerDown={handleTrackPointerDown}
                  onPointerMove={handleTrackPointerMove}
                  onPointerUp={stopTrackDragging}
                  onPointerCancel={stopTrackDragging}
                  className="relative flex h-11 cursor-grab touch-none select-none items-center active:cursor-grabbing"
                >
                  {/* Full Track Background */}
                  <div
                    aria-hidden="true"
                    className="h-2 w-full overflow-hidden rounded-full bg-white/20"
                  >
                    <div
                      style={{ width: `${sliderPercent}%` }}
                      className="h-full rounded-full bg-gradient-to-r from-soft-cream via-gold to-sun-yellow"
                    />
                  </div>

                  {/* Subtle Hour Tick Marks */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 flex justify-between px-0.5"
                  >
                    {sliderConfig.markers.map((marker) => (
                      <span
                        key={marker.minutes}
                        className="h-3 w-px bg-white/35"
                      />
                    ))}
                  </div>

                  {/* Sun Thumb */}
                  <div
                    aria-hidden="true"
                    style={{ left: `calc(${sliderPercent}% - 13px)` }}
                    className="pointer-events-none absolute flex h-[26px] w-[26px] items-center justify-center rounded-full border-2 border-deep-green bg-gold shadow-[0_0_18px_rgba(253,200,2,0.75)]"
                  >
                    <span className="h-2 w-2 rounded-full bg-deep-green" />
                  </div>

                  {/* Accessible Native Range Input for Keyboard & Screen Readers */}
                  <input
                    type="range"
                    min={sliderConfig.minMinutes}
                    max={sliderConfig.maxMinutes}
                    step={sliderConfig.stepMinutes}
                    value={minutes}
                    onChange={(event) => setMinutes(Number(event.target.value))}
                    aria-label="Drag the sky from 06:00 to 23:00"
                    aria-valuetext={`${timeLabel}, ${periodLabel}`}
                    className="peer absolute inset-0 h-full w-full cursor-grab opacity-0 active:cursor-grabbing"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -inset-1 rounded-full ring-2 ring-transparent peer-focus-visible:ring-sun-yellow"
                  />
                </div>

                {/* Clickable Hour Markers */}
                <div className="mt-1.5 flex items-center justify-between">
                  {sliderConfig.markers.map((marker) => {
                    const isClosest = Math.abs(minutes - marker.minutes) <= 45;
                    return (
                      <button
                        key={marker.minutes}
                        type="button"
                        onClick={() => setMinutes(marker.minutes)}
                        className={`rounded px-1 py-0.5 text-[11px] tabular-nums tracking-[0.12em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold ${
                          isClosest
                            ? "font-medium text-gold"
                            : "text-soft-cream/75 hover:text-white"
                        }`}
                      >
                        {marker.label}
                      </button>
                    );
                  })}
                </div>
              </div>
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
          <span className="text-[11px] uppercase tracking-[0.22em] text-white/80">
            {siteData.brand.name} · {siteData.featuredVilla.location}
          </span>
          <span className="inline-flex items-center gap-2.5 text-[11px] uppercase tracking-[0.22em] text-soft-cream/90">
            <span>{siteData.hero.scrollHint}</span>
            <span aria-hidden="true" className="h-[2px] w-6 bg-gold" />
          </span>
        </motion.div>
      </div>
    </section>
  );
}
