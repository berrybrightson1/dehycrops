"use client";

import { motion } from "framer-motion";
import { scrollReveal, viewport } from "@/lib/motion";

const EMBED_URL = "https://www.youtube.com/embed/bryW7N444_o?si=7gYZCrbn2XmnXXI_";

export function FarmVisitVideo() {
  return (
    <section className="border-y border-dehy-brown/10 bg-white py-12 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={scrollReveal}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          className="text-center"
        >
          <span className="text-xs font-semibold uppercase tracking-[0.2em] text-dehy-lime">
            See Us in Action
          </span>
          <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-dehy-green sm:mt-4 sm:text-4xl">
            Farm Visit
          </h2>
          <p className="mt-2 text-base text-dehy-green/80 sm:text-lg">
            Watch how we work with farmers and our solar dehydration process.
          </p>
        </motion.div>
        <motion.div
          variants={scrollReveal}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          className="mt-8 mx-auto max-w-4xl overflow-hidden rounded-2xl border border-dehy-green/10 bg-dehy-cream/30 shadow-xl sm:mt-12"
        >
          <div className="relative aspect-video">
            <iframe
              src={EMBED_URL}
              title="Dehy Crops farm visit"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              className="absolute inset-0 h-full w-full"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
