"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { scrollReveal, viewport } from "@/lib/motion";

const aboutImage = "/images/hero/slide-2.webp";

const bullets = [
  "We offer a full range of services—from solar dehydration to bulk export.",
  "We have certified professionals and traceable, quality-controlled processes.",
];

export function AboutHome() {
  return (
    <section className="bg-dehy-green py-24 sm:py-32" data-dark-bg>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <motion.div
            variants={scrollReveal}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            className="relative"
          >
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
              <Image
                src={aboutImage}
                alt="Dehy Crops solar dehydration and farming"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute bottom-4 left-4 rounded-lg bg-dehy-lime px-4 py-2 text-sm font-semibold text-dehy-green shadow-lg">
                Award-Winning Approach
              </div>
            </div>
          </motion.div>
          <motion.div
            variants={scrollReveal}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
          >
            <p className="text-xs font-semibold uppercase tracking-widest text-dehy-lime">
              About Us
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-dehy-cream sm:text-4xl">
              We&apos;re Best Agriculture & Organic Farms
            </h2>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-dehy-cream/85">
              Our approach combines traditional agricultural wisdom with modern
              solar technology. The result: less waste, more value, and a
              sustainable supply chain.
            </p>
            <ul className="mt-8 space-y-4">
              {bullets.map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-dehy-cream/90">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-dehy-lime" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-10 flex flex-wrap gap-4">
              <Button
                asChild
                size="lg"
                className="gap-2 bg-dehy-lime text-dehy-green hover:bg-dehy-cream"
              >
                <Link href="/about">
                  Learn More
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="border-dehy-cream/40 text-dehy-cream hover:bg-dehy-cream/10"
              >
                <Link href="/contact">Contact Us</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
