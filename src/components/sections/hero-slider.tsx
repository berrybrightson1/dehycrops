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
    <section className="relative -mt-16 h-[calc(85vh+4rem)] min-h-[calc(500px+4rem)] overflow-hidden pt-16">
      {/* Full-screen background images */}
      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          initial={{ opacity: 0, x: "100%" }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: "-100%" }}
          transition={{ duration: 0.5 }}
          className="absolute inset-0 bg-dehy-green"
        >
          <Image
            src={slide.image}
            alt=""
            fill
            className="object-cover"
            priority={index === 0}
            sizes="100vw"
            onError={(e) => {
              (e.target as HTMLImageElement).style.display = "none";
            }}
          />
          {/* Dark overlay over slider images – reduced so images remain visible */}
          <div
            className="absolute inset-0 bg-dehy-green/50"
            aria-hidden
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-dehy-green/80 via-dehy-green/65 to-dehy-green/50"
            aria-hidden
          />
        </motion.div>
      </AnimatePresence>

      {/* Decorative shape - leaf/circle in corner */}
      <div className="pointer-events-none absolute bottom-0 left-0 z-[1] opacity-20" aria-hidden>
        <svg width="280" height="280" viewBox="0 0 280 280" fill="none" className="h-48 w-48 sm:h-64 sm:w-64 lg:h-72 lg:w-72">
          <circle cx="140" cy="140" r="120" stroke="currentColor" strokeWidth="1" className="text-dehy-lime" />
          <circle cx="140" cy="140" r="80" stroke="currentColor" strokeWidth="0.5" className="text-dehy-lime" />
          <path d="M140 20 Q200 80 180 140 Q160 200 140 260 Q120 200 100 140 Q80 80 140 20" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-dehy-lime" />
        </svg>
      </div>

      {/* Content overlay - left-aligned, balanced in page width */}
      <div className="relative z-10 flex h-full flex-col items-center justify-center text-left">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 80 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -80 }}
                transition={{ duration: 0.4 }}
              >
                <span className="inline-block rounded-lg border-2 border-dehy-lime bg-dehy-cream/95 px-4 py-2 text-sm font-semibold text-dehy-green shadow-sm">
                  {slide.label}
                </span>
                <h1 className="mt-6 font-display text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl xl:text-7xl">
                  {Array.isArray(slide.headline)
                    ? slide.headline.map((line, i) => (
                        <span key={i} className="block whitespace-nowrap">
                          {line}
                        </span>
                      ))
                    : slide.headline}
                </h1>
                <p className="mt-6 max-w-2xl text-lg leading-relaxed text-dehy-cream">
                  {Array.isArray(slide.description)
                    ? slide.description.join(" ")
                    : slide.description}
                </p>
                <div className="mt-10 flex flex-wrap items-center gap-4">
                  <Button
                    asChild
                    size="lg"
                    className="gap-2 rounded-full bg-dehy-green px-8 text-white shadow-lg hover:bg-dehy-green/95"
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
                        className="gap-2 rounded-full border-2 border-dehy-lime bg-transparent px-8 text-white hover:bg-dehy-lime/20 hover:text-white"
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
                        className="gap-2 rounded-full border-2 border-dehy-lime bg-transparent px-8 text-white hover:bg-dehy-lime/20 hover:text-white"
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

      {/* Navigation arrows */}
      <button
        onClick={prev}
        aria-label="Previous slide"
        className="absolute left-4 top-1/2 z-10 -translate-y-1/2 rounded-full p-2 text-dehy-cream/80 transition-colors hover:bg-dehy-cream/10 hover:text-dehy-cream"
      >
        <ChevronLeft className="h-8 w-8 sm:h-10 sm:w-10" />
      </button>
      <button
        onClick={next}
        aria-label="Next slide"
        className="absolute right-4 top-1/2 z-10 -translate-y-1/2 rounded-full p-2 text-dehy-cream/80 transition-colors hover:bg-dehy-cream/10 hover:text-dehy-cream"
      >
        <ChevronRight className="h-8 w-8 sm:h-10 sm:w-10" />
      </button>

      {/* Pause/Play */}
      <button
        type="button"
        onClick={() => setPaused((p) => !p)}
        aria-label={paused ? "Play slideshow" : "Pause slideshow"}
        className="absolute bottom-8 left-4 z-10 rounded-full p-2 text-dehy-cream/80 transition-colors hover:bg-dehy-cream/10 hover:text-dehy-cream"
      >
        {paused ? <Play className="h-5 w-5" /> : <Pause className="h-5 w-5" />}
      </button>

      {/* Dot indicators */}
      <div className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            aria-label={`Go to slide ${i + 1}`}
            className={`h-2 rounded-full transition-all ${
              i === index
                ? "w-8 bg-dehy-lime"
                : "w-2 bg-dehy-cream/50 hover:bg-dehy-cream/70"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
