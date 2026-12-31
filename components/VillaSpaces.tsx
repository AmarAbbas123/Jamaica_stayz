"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "motion/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { siteData } from "@/data/siteData";

gsap.registerPlugin(ScrollTrigger);

export function VillaSpaces() {
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const isDraggingRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragStartScrollLeftRef = useRef(0);
  const [isDragging, setIsDragging] = useState(false);

  const spaces = siteData.villaSpaces;

  useEffect(() => {
    const sectionEl = sectionRef.current;
    if (!sectionEl) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const revealEls = sectionEl.querySelectorAll("[data-spaces-reveal]");
      const maskEls = sectionEl.querySelectorAll("[data-space-mask]");

      gsap.from(revealEls, {
        y: 24,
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

      if (maskEls.length > 0) {
        gsap.fromTo(
          maskEls,
          { clipPath: "inset(100% 0% 0% 0%)" },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 1.05,
            stagger: 0.08,
            ease: "power3.out",
            scrollTrigger: {
              trigger: trackRef.current ?? sectionEl,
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

  const scrollByCards = (direction: "prev" | "next") => {
    const track = trackRef.current;
    if (!track) return;

    const cardWidth = window.innerWidth < 640 ? 300 : 390;
    track.scrollBy({
      left: direction === "next" ? cardWidth : -cardWidth,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });
  };

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse" || !trackRef.current) return;
    isDraggingRef.current = true;
    setIsDragging(true);
    dragStartXRef.current = event.clientX;
    dragStartScrollLeftRef.current = trackRef.current.scrollLeft;
    trackRef.current.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current || !trackRef.current) return;
    const deltaX = event.clientX - dragStartXRef.current;
    trackRef.current.scrollLeft = dragStartScrollLeftRef.current - deltaX;
  };

  const stopDragging = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current || !trackRef.current) return;
    isDraggingRef.current = false;
    setIsDragging(false);
    if (trackRef.current.hasPointerCapture(event.pointerId)) {
      trackRef.current.releasePointerCapture(event.pointerId);
    }
  };

  return (
    <section
      id="spaces"
      ref={sectionRef}
      aria-labelledby="villa-spaces-heading"
      className="border-t border-[#0B131C]/10 bg-white py-20 text-[#0B131C] sm:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Header & Scroll Controls */}
        <div
          data-spaces-reveal
          className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end"
        >
          <div className="max-w-2xl">
            <div className="flex flex-wrap items-center gap-3">
              <span aria-hidden="true" className="h-[2px] w-8 bg-[#01BF63]" />
              <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#0B131C]/75 sm:text-xs">
                {spaces.eyebrow}
              </p>
              <span className="inline-flex items-center rounded-full bg-[#ECFF07] px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-[0.16em] text-[#0B131C]">
                {spaces.badge}
              </span>
            </div>

            <h2
              id="villa-spaces-heading"
              className="mt-4 font-serif text-4xl font-normal leading-[1.08] tracking-[-0.01em] text-[#0B131C] sm:text-5xl"
            >
              {spaces.title}
            </h2>

            <p className="mt-4 text-sm font-light leading-relaxed text-[#0B131C]/75 sm:text-base">
              {spaces.subtitle}
            </p>
          </div>

          <div className="flex items-center gap-3 self-start lg:self-end">
            <motion.button
              type="button"
              onClick={() => scrollByCards("prev")}
              whileHover={prefersReducedMotion ? undefined : { y: -2 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              aria-label="Scroll villa spaces left"
              className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-[#0B131C]/15 bg-white text-[#0B131C] transition-colors duration-300 hover:border-[#01BF63] hover:bg-[#01BF63] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#01BF63]"
            >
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
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </motion.button>

            <motion.button
              type="button"
              onClick={() => scrollByCards("next")}
              whileHover={prefersReducedMotion ? undefined : { y: -2 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.96 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              aria-label="Scroll villa spaces right"
              className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full bg-[#01BF63] text-[#0B131C] transition-colors duration-300 hover:bg-[#ECFF07] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#01BF63]"
            >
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
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </motion.button>
          </div>
        </div>

        {/* Horizontal Swipeable / Draggable Row */}
        <div
          ref={trackRef}
          data-lenis-prevent
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={stopDragging}
          onPointerCancel={stopDragging}
          aria-label="Villa spaces horizontal gallery"
          className={`mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 [scrollbar-width:none] sm:mt-12 sm:gap-6 [&::-webkit-scrollbar]:hidden ${
            isDragging ? "cursor-grabbing select-none" : "md:cursor-grab"
          }`}
        >
          {spaces.items.map((space) => (
            <motion.article
              key={space.id}
              whileHover={prefersReducedMotion ? undefined : { y: -4 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="group w-[82vw] max-w-[330px] shrink-0 snap-start rounded-2xl border border-[#0B131C]/10 bg-white p-3.5 shadow-[0_16px_40px_-24px_rgba(11,19,28,0.22)] transition-shadow duration-300 hover:shadow-[0_24px_48px_-20px_rgba(11,19,28,0.24)] sm:w-[340px] sm:max-w-none lg:w-[370px]"
            >
              <div
                data-space-mask
                className="relative aspect-[4/4.4] w-full overflow-hidden rounded-xl bg-[#FDF5C6]"
              >
                <Image
                  src={space.src}
                  alt={space.alt}
                  fill
                  draggable={false}
                  sizes="(max-width: 640px) 82vw, 370px"
                  className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                />

                <span className="absolute left-3.5 top-3.5 inline-flex items-center rounded-full bg-[#FDF5C6]/95 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-[#0B131C] backdrop-blur-sm">
                  {space.category}
                </span>
              </div>

              <div className="px-1.5 pb-1.5 pt-4">
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="font-serif text-2xl font-normal text-[#0B131C]">
                    {space.title}
                  </h3>
                  <span className="text-xs font-medium tracking-[0.14em] text-[#01BF63]">
                    {space.index}
                  </span>
                </div>

                <div className="mt-3 flex items-center justify-between gap-3 border-t border-[#0B131C]/10 pt-3 text-xs">
                  <span className="uppercase tracking-[0.14em] text-[#0B131C]/60">
                    {space.detailLabel}
                  </span>
                  <span className="italic text-[#0B131C]/55">
                    {space.detailValue}
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
