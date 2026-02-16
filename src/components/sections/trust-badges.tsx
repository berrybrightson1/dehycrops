"use client";

import { motion } from "framer-motion";
import { Leaf, Sun, Shield, Globe } from "lucide-react";
import { scrollReveal, viewport } from "@/lib/motion";

const badges = [
  { icon: Sun, label: "100% Solar Powered" },
  { icon: Leaf, label: "Sustainable" },
  { icon: Shield, label: "Traceable" },
  { icon: Globe, label: "Export Ready" },
];

export function TrustBadges() {
  return (
    <section className="bg-dehy-lime/20 py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={scrollReveal}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          className="grid grid-cols-1 items-center gap-8 sm:grid-cols-2 lg:grid-cols-4"
        >
          {badges.map((badge) => (
            <div
              key={badge.label}
              className="flex flex-col items-center gap-4 text-center sm:flex-row sm:text-left"
            >
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-dehy-green text-dehy-cream shadow-lg">
                <badge.icon className="h-8 w-8 text-dehy-lime" />
              </div>
              <span className="text-sm font-semibold text-dehy-green sm:text-base">
                {badge.label}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
