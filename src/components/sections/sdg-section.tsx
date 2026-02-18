"use client";

import { motion } from "framer-motion";
import { Target, UtensilsCrossed, Leaf, Recycle } from "lucide-react";
import { scrollReveal, scrollRevealLeft, viewport } from "@/lib/motion";

const sdgs = [
  {
    number: "01",
    title: "No Poverty",
    icon: Target,
    description:
      "Post-harvest loss pushes smallholder farmers deeper into poverty. By turning surplus into saleable dried products, we create a stable secondary income. Farmers earn from produce that would otherwise rot—meaning more cash in their pockets and less dependence on volatile fresh-market prices.",
  },
  {
    number: "02",
    title: "Zero Hunger",
    icon: UtensilsCrossed,
    description:
      "When food is preserved instead of wasted, more of it reaches tables. Solar dehydration extends shelf life from days to months, so nutritious vegetables are available off-season and in regions with limited cold chain. We support food security by reducing loss and making quality ingredients accessible.",
  },
  {
    number: "03",
    title: "Climate Action",
    icon: Leaf,
    description:
      "Our operations run on 100% solar energy—no diesel, no grid dependency. Low-temperature drying preserves nutrients without fossil fuels. By cutting waste we also reduce the emissions and resources spent on food that never gets eaten. Clean technology for a cleaner planet.",
  },
  {
    number: "04",
    title: "Responsible Consumption and Production",
    icon: Recycle,
    description:
      "We turn surplus and second-grade produce into value instead of landfill. Every batch is traceable from farm to package, so buyers know exactly what they are getting. Efficient use of resources, less waste, and transparent supply chains align with sustainable consumption and production.",
  },
];

export function SdgSection() {
  return (
    <section className="relative overflow-hidden border-y border-dehy-brown/10 bg-white py-12 sm:py-28">
      {/* Soft gradient accent */}
      <div
        className="absolute inset-0 bg-gradient-to-b from-dehy-lime/[0.04] via-transparent to-dehy-green/[0.03]"
        aria-hidden
      />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={scrollRevealLeft}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          className="max-w-2xl"
        >
          <span className="inline-block h-1 w-12 rounded-full bg-dehy-lime" aria-hidden />
          <p className="mt-4 text-xs font-semibold uppercase tracking-[0.2em] text-dehy-lime">
            Our Impact
          </p>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-dehy-green sm:text-4xl">
            SDGs We Seek to Solve
          </h2>
          <p className="mt-4 text-base leading-relaxed text-dehy-green/75">
            Dehy Crops aligns with the United Nations Sustainable Development Goals. Our solar-powered dehydration and cold-chain solutions directly support these four priorities.
          </p>
        </motion.div>

        <div className="mt-8 grid gap-4 sm:mt-10 sm:gap-6 lg:mt-16 sm:grid-cols-2 lg:grid-cols-4">
          {sdgs.map((sdg, i) => {
            const Icon = sdg.icon;
            return (
              <motion.article
                key={sdg.number}
                variants={scrollReveal}
                initial="hidden"
                whileInView="visible"
                viewport={viewport}
                custom={i}
                className="group relative flex flex-col rounded-xl bg-dehy-cream/40 p-4 text-left shadow-[0_1px_3px_rgba(26,77,46,0.06)] transition-all hover:shadow-[0_8px_32px_rgba(26,77,46,0.08)] sm:rounded-2xl sm:p-7"
              >
                <span
                  className="pointer-events-none absolute right-3 top-3 font-display text-4xl font-bold leading-none text-dehy-green/[0.06] sm:right-5 sm:top-5 sm:text-7xl"
                  aria-hidden
                >
                  {sdg.number}
                </span>
                <div className="relative">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border-2 border-dehy-lime/30 bg-white text-dehy-green shadow-sm transition-colors group-hover:border-dehy-lime group-hover:bg-dehy-lime/10 sm:h-14 sm:w-14 sm:rounded-2xl">
                    <Icon className="h-5 w-5 sm:h-7 sm:w-7" strokeWidth={2} />
                  </div>
                  <p className="mt-3 text-[10px] font-bold uppercase tracking-wider text-dehy-lime sm:mt-5 sm:text-xs">
                    SDG {sdg.number}
                  </p>
                  <h3 className="mt-1.5 font-display text-sm font-semibold text-dehy-green sm:mt-2 sm:text-lg">
                    {sdg.title}
                  </h3>
                  <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-dehy-green/80 sm:mt-4 sm:line-clamp-none sm:text-sm">
                    {sdg.description}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
