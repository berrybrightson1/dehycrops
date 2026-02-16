"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Leaf, Sun, Users } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { AnimatedCounter } from "@/components/ui/animated-counter";

const impactBgImage = "/images/hero/slide-2.webp";

export function ImpactBanner() {
  return (
    <section className="relative overflow-hidden py-24 sm:py-32" data-dark-bg>
      <div className="absolute inset-0 bg-dehy-green">
        <Image
          src={impactBgImage}
          alt=""
          fill
          className="object-cover opacity-40"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-dehy-green/85" aria-hidden />
      </div>
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-xs font-semibold uppercase tracking-widest text-dehy-lime">
              Our Impact
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-dehy-cream sm:text-4xl lg:text-5xl">
              Sustainability. Farmer Support. Impact.
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-dehy-cream/85">
              We partner with farmers to reduce waste and create value through
              solar-powered dehydration. Every kilogram preserved is a step
              toward food security and climate resilience.
            </p>
            <div className="mt-10 flex flex-wrap gap-8">
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-dehy-cream/10 sm:h-16 sm:w-16">
                  <Leaf className="h-7 w-7 text-dehy-lime sm:h-8 sm:w-8" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-dehy-cream">
                    <AnimatedCounter value={2} suffix=" Months+" duration={1200} />
                  </p>
                  <p className="text-sm text-dehy-cream/70">
                    Shelf Life Extension
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-dehy-cream/10 sm:h-16 sm:w-16">
                  <Sun className="h-7 w-7 text-dehy-lime sm:h-8 sm:w-8" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-dehy-cream">
                    <AnimatedCounter value={100} suffix="%" duration={1200} />
                  </p>
                  <p className="text-sm text-dehy-cream/70">Solar Powered</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-dehy-cream/10 sm:h-16 sm:w-16">
                  <Users className="h-7 w-7 text-dehy-lime sm:h-8 sm:w-8" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-dehy-cream">
                    <AnimatedCounter value={500} suffix="+" duration={1500} />
                  </p>
                  <p className="text-sm text-dehy-cream/70">Farmers Supported</p>
                </div>
              </div>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex justify-center lg:justify-end"
          >
            <Button
              asChild
              size="lg"
              className="bg-dehy-lime text-dehy-green hover:bg-dehy-cream"
            >
              <Link href="/about">Learn Our Story</Link>
            </Button>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
