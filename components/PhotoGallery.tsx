"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { siteData } from "@/data/siteData";

gsap.registerPlugin(ScrollTrigger);

const GALLERY_GRID_CLASSES = [
  // 0: Large primary photo (top-left on desktop, full width on mobile)
  "col-span-2 aspect-[4/3] lg:col-span-6 lg:row-span-2 lg:aspect-auto",
  // 1: Top-right wide photo
  "col-span-1 aspect-square lg:col-span-6 lg:row-span-1 lg:aspect-auto",
  // 2: Mid-right compact frame
  "col-span-1 aspect-square lg:col-span-3 lg:row-span-1 lg:aspect-auto",
  // 3: Right-edge tall portrait spanning rows 2–3
  "col-span-1 aspect-[3/4] lg:col-span-3 lg:row-span-2 lg:aspect-auto",
  // 4: Bottom-left medium frame
  "col-span-1 aspect-[3/4] lg:col-span-5 lg:row-span-1 lg:aspect-auto",
  // 5: Bottom-center frame
  "col-span-2 aspect-[16/10] lg:col-span-4 lg:row-span-1 lg:aspect-auto",
] as const;

export function PhotoGallery() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const lastFocusedRef = useRef<HTMLElement | null>(null);
  const touchStartXRef = useRef<number | null>(null);

  const photos = siteData.gallery.photos;
  const isOpen = activeIndex !== null;

  useEffect(() => {
    const sectionEl = sectionRef.current;
    if (!sectionEl) return;

    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const revealEls = sectionEl.querySelectorAll("[data-gallery-reveal]");
      const maskEls = sectionEl.querySelectorAll("[data-gallery-mask]");

      gsap.from(revealEls, {
        y: 24,
        opacity: 0,
        duration: 0.9,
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
              trigger: gridRef.current ?? sectionEl,
              start: "top 80%",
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

  const openLightbox = (index: number) => {
    lastFocusedRef.current = document.activeElement as HTMLElement | null;
    setActiveIndex(index);
  };

  const closeLightbox = useCallback(() => {
    setActiveIndex(null);
    requestAnimationFrame(() => {
      lastFocusedRef.current?.focus();
    });
  }, []);

  const showPrevious = useCallback(() => {
    setActiveIndex((current) => {
      if (current === null) return null;
      return (current - 1 + photos.length) % photos.length;
    });
  }, [photos.length]);

  const showNext = useCallback(() => {
    setActiveIndex((current) => {
      if (current === null) return null;
      return (current + 1) % photos.length;
    });
  }, [photos.length]);

  useEffect(() => {
    if (!isOpen) return;

    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeLightbox();
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        showPrevious();
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        showNext();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, closeLightbox, showPrevious, showNext]);

  const handleTouchStart = (event: React.TouchEvent<HTMLDivElement>) => {
    touchStartXRef.current = event.changedTouches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (event: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartXRef.current === null) return;
    const endX = event.changedTouches[0]?.clientX ?? touchStartXRef.current;
    const deltaX = endX - touchStartXRef.current;
    touchStartXRef.current = null;

    if (Math.abs(deltaX) < 45) return;
    if (deltaX > 0) {
      showPrevious();
    } else {
      showNext();
    }
  };

  const currentPhoto = activeIndex !== null ? photos[activeIndex] : null;

  return (
    <section
      id="gallery"
      ref={sectionRef}
      aria-labelledby="gallery-heading"
      className="border-t border-[#0B131C]/10 bg-[#FDF5C6] py-20 text-[#0B131C] sm:py-28 lg:py-36"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        {/* Section Heading */}
        <div
          data-gallery-reveal
          className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
        >
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <span aria-hidden="true" className="h-[2px] w-8 bg-[#01BF63]" />
              <p className="text-[11px] font-medium uppercase tracking-[0.26em] text-[#0B131C]/75 sm:text-xs">
                {siteData.gallery.eyebrow}
              </p>
              <span className="inline-flex items-center rounded-full bg-[#ECFF07] px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-[0.16em] text-[#0B131C]">
                {siteData.gallery.badge}
              </span>
            </div>
            <h2
              id="gallery-heading"
              className="mt-4 font-serif text-4xl font-normal leading-[1.08] tracking-[-0.01em] text-[#0B131C] sm:text-5xl"
            >
              {siteData.gallery.title}
            </h2>
          </div>

          <p className="text-sm text-[#0B131C]/70 sm:text-right">
            {siteData.gallery.subtitle}
          </p>
        </div>

        {/* Asymmetric Editorial Photo Mosaic */}
        <div
          ref={gridRef}
          className="mt-10 grid grid-cols-2 gap-3.5 sm:mt-12 sm:gap-5 lg:grid-cols-12 lg:grid-rows-[250px_250px_250px] lg:gap-5"
        >
          {photos.map((photo, index) => {
            const layoutClass =
              GALLERY_GRID_CLASSES[index] ??
              "col-span-1 aspect-square lg:col-span-4";
            const isFeature = index === 0;

            return (
              <motion.div
                key={photo.id}
                whileHover={prefersReducedMotion ? undefined : { y: -3 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
                className={layoutClass}
              >
                <div
                  data-gallery-mask
                  className="h-full w-full overflow-hidden rounded-xl bg-[#37263A]/10 shadow-[0_16px_40px_-24px_rgba(11,19,28,0.22)] sm:rounded-2xl"
                >
                  <button
                    type="button"
                    onClick={() => openLightbox(index)}
                    aria-label={`Open ${photo.caption} in full screen`}
                    className="group relative h-full w-full text-left focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-[#01BF63]"
                  >
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      sizes={
                        isFeature
                          ? "(max-width: 1024px) 100vw, 50vw"
                          : "(max-width: 1024px) 50vw, 33vw"
                      }
                      className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                    />

                    {/* Subtle Hover Scrim & Caption */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#37263A]/80 via-[#37263A]/15 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100"
                    />
                    <span className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between px-4 py-3 text-xs tracking-[0.14em] text-white opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100 sm:px-5 sm:py-4">
                      <span className="uppercase">{photo.caption}</span>
                      <span
                        aria-hidden="true"
                        className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#01BF63] text-xs font-medium text-[#0B131C]"
                      >
                        ↗
                      </span>
                    </span>
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Full-Screen Lightbox */}
      <AnimatePresence>
        {isOpen && currentPhoto && activeIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${currentPhoto.caption} — photo ${activeIndex + 1} of ${photos.length}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.25,
              ease: "easeOut",
            }}
            onClick={(event) => {
              if (event.target === event.currentTarget) {
                closeLightbox();
              }
            }}
            className="fixed inset-0 z-50 flex flex-col justify-between bg-[#37263A]/96 p-4 text-white backdrop-blur-md sm:p-8"
          >
            {/* Lightbox Top Bar */}
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-[#FDF5C6]">
                <span className="inline-flex items-center rounded-full bg-[#ECFF07] px-2.5 py-0.5 text-[11px] font-medium text-[#0B131C]">
                  {String(activeIndex + 1).padStart(2, "0")} /{" "}
                  {String(photos.length).padStart(2, "0")}
                </span>
                <span aria-hidden="true" className="h-px w-5 bg-white/25" />
                <span className="truncate">{currentPhoto.caption}</span>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={closeLightbox}
                aria-label="Close full-screen photo"
                className="inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-full border border-white/25 px-4 text-xs uppercase tracking-[0.18em] text-white transition-colors hover:border-[#01BF63] hover:bg-[#01BF63] hover:text-[#0B131C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ECFF07]"
              >
                <span className="hidden sm:inline">Close</span>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="h-4 w-4 stroke-current"
                  fill="none"
                  strokeWidth={1.7}
                >
                  <path strokeLinecap="round" d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
            </div>

            {/* Lightbox Main Image + Desktop Prev/Next + Mobile Touch Swipe */}
            <div
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
              onClick={(event) => {
                if (event.target === event.currentTarget) {
                  closeLightbox();
                }
              }}
              className="relative my-4 flex flex-1 items-center justify-center gap-4 sm:gap-8"
            >
              <button
                type="button"
                onClick={showPrevious}
                aria-label="Previous photo"
                className="hidden min-h-12 min-w-12 shrink-0 items-center justify-center rounded-full border border-white/25 text-white transition-colors hover:border-[#01BF63] hover:bg-[#01BF63] hover:text-[#0B131C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ECFF07] sm:inline-flex"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="h-5 w-5 stroke-current"
                  fill="none"
                  strokeWidth={1.7}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
              </button>

              <motion.div
                key={currentPhoto.id}
                initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 0.25,
                  ease: "easeOut",
                }}
                className="relative h-[64svh] w-full max-w-5xl sm:h-[74svh]"
              >
                <Image
                  src={currentPhoto.src}
                  alt={currentPhoto.alt}
                  fill
                  sizes="100vw"
                  className="object-contain"
                />
              </motion.div>

              <button
                type="button"
                onClick={showNext}
                aria-label="Next photo"
                className="hidden min-h-12 min-w-12 shrink-0 items-center justify-center rounded-full border border-white/25 text-white transition-colors hover:border-[#01BF63] hover:bg-[#01BF63] hover:text-[#0B131C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ECFF07] sm:inline-flex"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  className="h-5 w-5 stroke-current"
                  fill="none"
                  strokeWidth={1.7}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </button>
            </div>

            {/* Lightbox Bottom Bar */}
            <div className="flex items-center justify-between gap-4 border-t border-white/15 pt-4">
              <div className="flex items-center gap-3 sm:hidden">
                <button
                  type="button"
                  onClick={showPrevious}
                  aria-label="Previous photo"
                  className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full border border-white/25 px-4 text-xs uppercase tracking-[0.16em] text-white"
                >
                  Prev
                </button>
                <button
                  type="button"
                  onClick={showNext}
                  aria-label="Next photo"
                  className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-full bg-[#01BF63] px-4 text-xs font-medium uppercase tracking-[0.16em] text-[#0B131C]"
                >
                  Next
                </button>
              </div>

              <p className="font-serif text-lg text-[#FDF5C6] sm:text-xl">
                {currentPhoto.caption}
              </p>

              <p className="hidden text-[11px] uppercase tracking-[0.2em] text-white/60 sm:block">
                Use ← → keys · Esc to close
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
