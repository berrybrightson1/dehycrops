"use client";

import { motion } from "framer-motion";

interface PageHeroProps {
  label?: string;
  title: string;
  description?: string;
}

export function PageHero({ label, title, description }: PageHeroProps) {
  return (
    <section className="bg-dehy-green py-16 sm:py-24" data-dark-bg>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="max-w-3xl"
        >
          {label && (
            <span className="inline-block rounded-lg border-2 border-dehy-lime bg-dehy-cream/5 px-4 py-2 text-sm font-semibold text-dehy-lime">
              {label}
            </span>
          )}
          <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-dehy-cream sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          {description && (
            <p className="mt-6 text-lg leading-relaxed text-dehy-cream/85">
              {description}
            </p>
          )}
        </motion.div>
      </div>
    </section>
  );
}
