"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, ArrowRight, Pause, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useContact } from "@/components/layout/layout-client";
import heroSlidesData from "@/data/hero-slides.json";

const slides = heroSlidesData.slides;
const AUTOPLAY_INTERVAL = 6000;

export function HeroSlider() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const contact = useContact();

  const next = useCallback(() => {
    setIndex((i) => (i + 1) % slides.length);
  }, []);

  const prev = useCallback(() => {
    setIndex((i) => (i - 1 + slides.length) % slides.length);
  }, []);

  useEffect(() => {
    if (paused) return;
    const id = setInterval(next, AUTOPLAY_INTERVAL);
    return () => clearInterval(id);
  }, [next, paused]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [prev, next]);

  const slide = slides[index];

  const handleCtaSecondary = () => {
    if (slide.ctaSecondary?.action === "partner") {
      contact?.openPartner();
    } else if (slide.ctaSecondary?.action === "contact") {
      contact?.openContact();
    } else if (slide.ctaSecondary?.href) {
      window.location.href = slide.ctaSecondary.href;
    }
  };

  return (
    <section
      className="relative -mt-16 overflow-hidden pt-16 min-h-[75vh] sm:min-h-[80vh] lg:min-h-[85vh] max-h-[90vh]"
      aria-label="Hero carousel"
    >
      {/* Full-screen background images */}
      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45 }}
          className="absolute inset-0 bg-dehy-green"
        >
          <Image
            src={slide.image}
            alt=""
            fill
            className="object-cover object-center"
            priority={index === 0}
            sizes="100vw"
            onError={(e) => {
              (e.target as HTMLImageElement).style.display = "none";
            }}
          />
          {/* Overlay: stronger on left for text, lighter on right so image shows (desktop) */}
          <div
            className="absolute inset-0 bg-gradient-to-r from-dehy-green/95 from-0% via-dehy-green/75 via-45% to-dehy-green/55 to-100%"
            aria-hidden
          />
          {/* Mobile: more even overlay for readability */}
          <div
            className="absolute inset-0 bg-dehy-green/40 sm:hidden"
            aria-hidden
          />
        </motion.div>
      </AnimatePresence>

      {/* Decorative shape - subtle on mobile */}
      <div
        className="pointer-events-none absolute bottom-0 left-0 z-[1] opacity-10 sm:opacity-20"
        aria-hidden
      >
        <svg
          width="280"
          height="280"
          viewBox="0 0 280 280"
          fill="none"
          className="h-36 w-36 sm:h-56 sm:w-56 lg:h-72 lg:w-72"
        >
          <circle
            cx="140"
            cy="140"
            r="120"
            stroke="currentColor"
            strokeWidth="1"
            className="text-dehy-lime"
          />
          <circle
            cx="140"
            cy="140"
            r="80"
            stroke="currentColor"
            strokeWidth="0.5"
            className="text-dehy-lime"
          />
          <path
            d="M140 20 Q200 80 180 140 Q160 200 140 260 Q120 200 100 140 Q80 80 140 20"
            fill="none"
            stroke="currentColor"
            strokeWidth="0.5"
            className="text-dehy-lime"
          />
        </svg>
      </div>

      {/* Content: left-aligned, responsive width */}
      <div className="relative z-10 flex min-h-[75vh] sm:min-h-[80vh] lg:min-h-[85vh] flex-col justify-center py-12 sm:py-16 lg:py-20">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-xl lg:max-w-2xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.35 }}
                className="flex flex-col"
              >
                {/* Badge */}
                <span className="inline-flex w-fit rounded-lg border-2 border-dehy-lime bg-dehy-cream/95 px-3 py-1.5 text-xs font-semibold text-dehy-green shadow-sm sm:px-4 sm:py-2 sm:text-sm">
                  {slide.label}
                </span>

                {/* Headline */}
                <h1 className="mt-4 font-display text-3xl font-bold leading-[1.15] tracking-tight text-white sm:mt-5 sm:text-4xl md:text-5xl lg:text-6xl xl:text-6xl">
                  {Array.isArray(slide.headline)
                    ? slide.headline.map((line, i) => (
                        <span key={i} className="block">
                          {line}
                        </span>
                      ))
                    : slide.headline}
                </h1>

                {/* Description */}
                <p className="mt-4 max-w-lg text-sm leading-relaxed text-dehy-cream/95 sm:mt-5 sm:text-base lg:text-lg">
                  {Array.isArray(slide.description)
                    ? slide.description.join(" ")
                    : slide.description}
                </p>

                {/* CTAs */}
                <div className="mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:flex-wrap sm:gap-4">
                  <Button
                    asChild
                    size="lg"
                    className="w-full gap-2 rounded-full bg-dehy-green px-6 py-6 text-base font-semibold text-white shadow-lg hover:bg-dehy-green/95 sm:w-auto sm:px-8 sm:py-6"
                  >
                    <Link href={slide.cta.href}>
                      {slide.cta.label}
                      <ArrowRight className="h-5 w-5 text-dehy-lime" />
                    </Link>
                  </Button>
                  {slide.ctaSecondary &&
                    (slide.ctaSecondary.href ? (
                      <Button
                        asChild
                        size="lg"
                        variant="outline"
                        className="w-full gap-2 rounded-full border-2 border-dehy-lime bg-transparent px-6 py-6 text-base font-semibold text-white hover:bg-dehy-lime/20 hover:text-white sm:w-auto sm:px-8"
                      >
                        <Link href={slide.ctaSecondary.href}>
                          {slide.ctaSecondary.label}
                          <ArrowRight className="h-5 w-5 text-dehy-lime" />
                        </Link>
                      </Button>
                    ) : (
                      <Button
                        size="lg"
                        variant="outline"
                        className="w-full gap-2 rounded-full border-2 border-dehy-lime bg-transparent px-6 py-6 text-base font-semibold text-white hover:bg-dehy-lime/20 hover:text-white sm:w-auto sm:px-8"
                        onClick={handleCtaSecondary}
                      >
                        {slide.ctaSecondary.label}
                        <ArrowRight className="h-5 w-5 text-dehy-lime" />
                      </Button>
                    ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Navigation arrows - touch-friendly on mobile */}
      <button
        onClick={prev}
        aria-label="Previous slide"
        className="absolute left-2 top-1/2 z-10 -translate-y-1/2 rounded-full p-2.5 text-dehy-cream/80 transition-colors hover:bg-dehy-cream/10 hover:text-dehy-cream focus:outline-none focus:ring-2 focus:ring-dehy-lime/50 sm:left-4 sm:p-2"
      >
        <ChevronLeft className="h-7 w-7 sm:h-9 sm:w-9" />
      </button>
      <button
        onClick={next}
        aria-label="Next slide"
        className="absolute right-2 top-1/2 z-10 -translate-y-1/2 rounded-full p-2.5 text-dehy-cream/80 transition-colors hover:bg-dehy-cream/10 hover:text-dehy-cream focus:outline-none focus:ring-2 focus:ring-dehy-lime/50 sm:right-4 sm:p-2"
      >
        <ChevronRight className="h-7 w-7 sm:h-9 sm:w-9" />
      </button>

      {/* Bottom bar: play/pause + slide counter + dots */}
      <div className="absolute bottom-0 left-0 right-0 z-10 flex items-center justify-between px-4 pb-6 sm:px-6 sm:pb-8">
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-label={paused ? "Play slideshow" : "Pause slideshow"}
          className="rounded-full p-2 text-dehy-cream/70 transition-colors hover:bg-dehy-cream/10 hover:text-dehy-cream"
        >
          {paused ? (
            <Play className="h-5 w-5 sm:h-5 sm:w-5" />
          ) : (
            <Pause className="h-5 w-5 sm:h-5 sm:w-5" />
          )}
        </button>

        <div className="flex items-center gap-3">
          <span
            className="tabular-nums text-xs font-medium text-dehy-cream/70 sm:text-sm"
            aria-hidden
          >
            {String(index + 1).padStart(2, "0")}/{String(slides.length).padStart(2, "0")}
          </span>
          <div className="flex gap-1.5 sm:gap-2">
            {slides.map((_, i) => (
              <button
                key={i}
                onClick={() => setIndex(i)}
                aria-label={`Go to slide ${i + 1}`}
                aria-current={i === index ? "true" : undefined}
                className={`rounded-full transition-all focus:outline-none focus:ring-2 focus:ring-dehy-lime/50 focus:ring-offset-2 focus:ring-offset-transparent ${
                  i === index
                    ? "h-2 w-6 bg-dehy-lime sm:w-8"
                    : "h-2 w-2 bg-dehy-cream/50 hover:bg-dehy-cream/70"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Spacer so center content is truly centered */}
        <div className="w-9 sm:w-10" aria-hidden />
      </div>
    </section>
  );
}
