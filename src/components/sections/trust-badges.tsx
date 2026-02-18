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
    <section className="bg-dehy-lime/20 py-6 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 items-center gap-3 sm:grid-cols-4 sm:gap-6">
          {badges.map((badge) => (
            <motion.div
              key={badge.label}
              variants={scrollReveal}
              initial="hidden"
              whileInView="visible"
              viewport={viewport}
              className="flex flex-col items-center gap-2 text-center sm:flex-row sm:gap-4 sm:text-left"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-dehy-green text-dehy-cream shadow-lg sm:h-16 sm:w-16">
                <badge.icon className="h-5 w-5 text-dehy-lime sm:h-8 sm:w-8" />
              </div>
              <span className="text-xs font-semibold text-dehy-green sm:text-base">
                {badge.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
