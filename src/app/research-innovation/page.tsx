"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { FlaskConical, Sun, Leaf, TrendingUp, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/sections/page-hero";
import { cardClasses, cn } from "@/lib/utils";

const pillars = [
  {
    icon: Sun,
    title: "Solar technology",
    description: "We continuously improve our dehydration systems—efficiency, temperature control, and scalability. Research into hybrid and storage options for 24/7 readiness is part of our roadmap.",
  },
  {
    icon: Leaf,
    title: "Crop & quality",
    description: "Testing different crops, varieties, and drying parameters to maximize nutrient retention and shelf life. We work with farmers and institutions to validate best practices.",
  },
  {
    icon: TrendingUp,
    title: "Value chain innovation",
    description: "From cold storage to solar cold vans, we are piloting solutions that reduce loss at every step. Data on moisture, traceability, and logistics feeds back into product and process design.",
  },
];

export default function ResearchInnovationPage() {
  return (
    <>
      <PageHero
        label="R&D"
        title="Research & Innovation"
        description="We invest in solar tech, crop science, and value-chain solutions to reduce post-harvest loss and scale impact."
        backHref="/services"
        backLabel="Back to Services"
      />

      <section className="border-y border-dehy-brown/10 bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mx-auto max-w-3xl"
          >
            <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-dehy-lime/20">
              <FlaskConical className="h-7 w-7 text-dehy-green" />
            </div>
            <h2 className="mt-6 font-display text-2xl font-bold text-dehy-green sm:text-3xl">
              Why research matters
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-dehy-green/85">
              Post-harvest loss will only be solved with better technology and practices. At Dehy Crops, we combine field experience with targeted R&D: improving our solar dehydration systems, testing new crops and protocols, and piloting cold storage and transport solutions. Our goal is to deliver proven, scalable innovations that farmers and buyers can trust.
            </p>
          </motion.div>
          <div className="mt-16 grid gap-8 md:grid-cols-3">
            {pillars.map((pillar, i) => {
              const Icon = pillar.icon;
              return (
                <motion.article
                  key={pillar.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className={cn("flex flex-col p-6 sm:p-7", cardClasses)}
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-dehy-lime/15">
                    <Icon className="h-7 w-7 text-dehy-green" />
                  </div>
                  <h3 className="mt-5 font-display text-lg font-semibold text-dehy-green">{pillar.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-dehy-green/80">{pillar.description}</p>
                </motion.article>
              );
            })}
          </div>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mt-12 text-center"
          >
            <p className="text-dehy-green/80">Partnerships with universities and research institutions are welcome.</p>
            <Button asChild size="sm" className="mt-4 gap-2 bg-dehy-green text-dehy-cream hover:bg-dehy-green/90">
              <Link href="/contact?subject=Research%20partnership">
                Get in touch
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </>
  );
}
