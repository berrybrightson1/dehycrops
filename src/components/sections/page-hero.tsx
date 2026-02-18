"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";

interface PageHeroProps {
  label?: string;
  title: string;
  description?: string;
  backHref?: string;
  backLabel?: string;
}

export function PageHero({ label, title, description, backHref, backLabel = "Back" }: PageHeroProps) {
  return (
    <section className="bg-dehy-green py-16 sm:py-24" data-dark-bg>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {backHref && (
          <motion.div
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
            className="mb-6"
          >
            <Link
              href={backHref}
              className="inline-flex items-center gap-2 text-sm font-medium text-dehy-cream/80 transition-colors hover:text-dehy-lime"
            >
              <ArrowLeft className="h-4 w-4" />
              {backLabel}
            </Link>
          </motion.div>
        )}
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
