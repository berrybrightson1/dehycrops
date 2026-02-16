"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  TrendingDown,
  Leaf,
  Sun,
  Globe,
  ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cardClasses, cn } from "@/lib/utils";
import { scrollReveal, scrollRevealLeft, viewport } from "@/lib/motion";

const benefits = [
  {
    icon: TrendingDown,
    title: "Reduced Post-Harvest Losses",
    description:
      "Minimize waste with solar dehydration that preserves surplus crops before they spoil. Every kilogram saved supports farmers and reduces food insecurity.",
  },
  {
    icon: Leaf,
    title: "Nutrient Preservation",
    description:
      "Lock in vitamins and minerals through gentle, low-temperature drying. Our process retains flavor and nutritional value without additives.",
  },
  {
    icon: Sun,
    title: "Eco-Friendly Solar Tech",
    description:
      "100% solar-powered processing. Zero emissions. Sustainable from farm to market. Technology that works where the sun shines.",
  },
  {
    icon: Globe,
    title: "Export Quality",
    description:
      "Premium products meeting international standards for B2B and retail distribution. Traceable, consistent, and ready for global markets.",
  },
];

export function BenefitsGrid() {
  return (
    <section className="py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr] lg:items-start">
          <motion.div
            variants={scrollRevealLeft}
            initial="hidden"
            whileInView="visible"
            viewport={viewport}
            className="lg:sticky lg:top-24"
          >
            <p className="section-label">Why Dehy Crops</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-dehy-green sm:text-4xl">
              Built for impact
            </h2>
            <p className="mt-4 max-w-lg text-lg leading-relaxed text-dehy-green/80">
              Our approach combines traditional agricultural wisdom with modern
              solar technology. The result: less waste, more value, and a
              sustainable supply chain.
            </p>
            <Button asChild variant="outline" size="sm" className="mt-8 gap-2">
              <Link href="/services">
                Our Process
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </motion.div>
          <div className="grid gap-6 sm:grid-cols-2">
            {benefits.map((benefit, i) => (
              <motion.div
                key={benefit.title}
                variants={scrollReveal}
                initial="hidden"
                whileInView="visible"
                viewport={viewport}
                custom={i}
                className={cn("group relative overflow-hidden p-6 sm:p-7", cardClasses)}
              >
                <div className="absolute left-0 top-0 h-1 w-12 rounded-br bg-dehy-lime transition-all group-hover:w-16" />
                <div className="absolute -right-4 -top-4 h-20 w-20 rounded-full bg-dehy-lime/5 transition-colors group-hover:bg-dehy-lime/10" />
                <benefit.icon className="relative h-10 w-10 text-dehy-green transition-colors group-hover:text-dehy-lime" />
                <h3 className="relative mt-6 text-lg font-semibold text-dehy-green">
                  {benefit.title}
                </h3>
                <p className="relative mt-3 text-sm leading-relaxed text-dehy-green/75">
                  {benefit.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
