"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Sun, Users, Package, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { scrollReveal, scrollRevealLeft, viewport } from "@/lib/motion";
import { cardClasses, cn } from "@/lib/utils";

const pillars = [
  {
    icon: Sun,
    title: "Solar-powered preservation",
    description: "We extend shelf life with zero grid dependency and no emissions.",
  },
  {
    icon: Users,
    title: "Farmer partnerships",
    description: "Fair pricing and transparent terms. Your surplus becomes value.",
  },
  {
    icon: Package,
    title: "Export-quality products",
    description: "Traceable, consistent, and ready for domestic and international markets.",
  },
];

export function HomeIntro() {
  return (
    <section className="bg-dehy-cream/50 py-10 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-10">
          <motion.div
            variants={scrollRevealLeft}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            className="lg:col-span-5"
          >
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-dehy-lime">
              What we do
            </span>
            <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-dehy-green sm:text-3xl">
              From farm to market—turning surplus into value
            </h2>
            <p className="mt-4 text-dehy-green/80 sm:mt-5">
              We partner with farmers to preserve crops before they spoil, using solar dehydration. 
              Less waste, more income, and premium dried products for buyers worldwide.
            </p>
            <Button asChild size="lg" className="mt-6 gap-2 bg-dehy-green text-dehy-cream hover:bg-dehy-green/90 sm:mt-8">
              <Link href="/services">
                Explore our services
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </motion.div>
          <motion.div
            variants={scrollReveal}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            className="lg:col-span-7"
          >
            <div className="grid gap-3 sm:grid-cols-3 sm:gap-4">
              {pillars.map((pillar, i) => {
                const Icon = pillar.icon;
                return (
                  <motion.div
                    key={pillar.title}
                    variants={scrollReveal}
                    initial="hidden"
                    whileInView="visible"
                    viewport={viewport}
                    custom={i}
                    className={cn("p-4 sm:p-5", cardClasses)}
                  >
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-dehy-lime/20 sm:h-10 sm:w-10">
                      <Icon className="h-4 w-4 text-dehy-green sm:h-5 sm:w-5" />
                    </div>
                    <h3 className="mt-3 text-sm font-semibold text-dehy-green sm:mt-4 sm:text-base">{pillar.title}</h3>
                    <p className="mt-1 text-xs leading-snug text-dehy-green/75 sm:mt-1.5 sm:text-sm">{pillar.description}</p>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
