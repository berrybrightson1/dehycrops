"use client";

import { motion } from "framer-motion";
import { Quote, Star, User } from "lucide-react";
import { cardClasses, cn } from "@/lib/utils";
import { scrollReveal, viewport } from "@/lib/motion";

const testimonials = [
  {
    quote:
      "Dehy Crops helped us preserve our tomato surplus. What would have been waste is now income.",
    author: "Farmer cooperative partner",
    role: "Ashanti Region",
  },
  {
    quote:
      "Consistent quality and traceability. Exactly what we need for our export orders.",
    author: "Bulk buyer",
    role: "International",
  },
];

function StarRating() {
  return (
    <div className="flex gap-0.5" aria-hidden>
      {[1, 2, 3, 4, 5].map((i) => (
        <Star key={i} className="h-4 w-4 fill-dehy-lime text-dehy-lime" />
      ))}
    </div>
  );
}

export function Testimonials() {
  return (
    <section className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={scrollReveal}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          className="text-center"
        >
          <h2 className="font-display text-3xl font-bold tracking-tight text-dehy-green sm:text-4xl">
            Trusted By 100+ Customers
          </h2>
          <p className="mt-2 text-lg text-dehy-green/80">
            What partners say about us
          </p>
        </motion.div>
        <div className="mt-16 grid gap-8 md:grid-cols-2">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              variants={scrollReveal}
              initial="hidden"
              whileInView="visible"
              viewport={viewport}
              custom={i}
              className={cn("relative p-6 sm:p-8", cardClasses)}
            >
              <Quote className="absolute left-6 top-6 h-14 w-14 text-dehy-lime/25" />
              <p className="relative text-lg leading-relaxed text-dehy-green/90">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="mt-4">
                <StarRating />
              </div>
              <div className="mt-6 flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-dehy-lime/15 text-dehy-green">
                  <User className="h-6 w-6" />
                </div>
                <div>
                  <p className="font-semibold text-dehy-green">{t.author}</p>
                  <p className="text-sm text-dehy-green/60">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
