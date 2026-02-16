"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Sun, Leaf, Package, Handshake, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import servicesData from "@/data/services.json";
import { scrollReveal, viewport } from "@/lib/motion";

const iconMap = { Sun, Leaf, Package, Handshake };

export function ServicesHome() {
  return (
    <section className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={scrollReveal}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          className="flex items-center gap-3"
        >
          <span className="h-1 w-12 rounded-full bg-dehy-lime" aria-hidden />
          <h2 className="font-display text-3xl font-bold tracking-tight text-dehy-green sm:text-4xl">
            We Offer Eco & Agriculture Services
          </h2>
        </motion.div>
        <p className="mt-4 max-w-2xl text-lg text-dehy-green/80">
          End-to-end solutions for farmers and buyers. Solar dehydration, processing, and export-ready supply.
        </p>
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {servicesData.services.map((service, i) => {
            const Icon = iconMap[service.icon as keyof typeof iconMap] || Package;
            return (
              <motion.div
                key={service.id}
                variants={scrollReveal}
                initial="hidden"
                whileInView="visible"
                viewport={viewport}
                custom={i}
                className="group overflow-hidden rounded-2xl bg-dehy-green p-8 shadow-xl transition-all duration-300 hover:shadow-2xl"
              >
                <div className="flex aspect-square items-center justify-center rounded-xl bg-dehy-cream/10">
                  <Icon className="h-14 w-14 text-dehy-lime" />
                </div>
                <h3 className="mt-6 text-xl font-semibold text-dehy-cream">
                  {service.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-dehy-cream/85">
                  {service.description}
                </p>
                <Button
                  asChild
                  size="sm"
                  className="mt-6 gap-2 bg-dehy-lime text-dehy-green hover:bg-dehy-cream"
                >
                  <Link href="/services">
                    Read More
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
