"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Package } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useContact } from "@/components/layout/layout-client";

export function Hero() {
  const contact = useContact();

  return (
    <section className="relative overflow-hidden">
      {/* Full-bleed dark hero with asymmetric layout */}
      <div className="relative bg-dehy-green">
        <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(26,77,46,0.95)_0%,rgba(26,77,46,0.85)_50%,rgba(79,111,82,0.9)_100%)]" />
        <div className="relative mx-auto max-w-7xl px-4 py-28 sm:px-6 sm:py-36 lg:px-8 lg:py-44">
          <div className="grid gap-16 lg:grid-cols-12 lg:gap-12">
            <div className="flex flex-col justify-center lg:col-span-7">
              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="text-xs font-semibold uppercase tracking-[0.2em] text-dehy-lime"
              >
                Solar-Powered Preservation
              </motion.p>
              <motion.h1
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.05 }}
                className="mt-4 font-display text-4xl font-bold tracking-tight text-dehy-cream sm:text-5xl lg:text-6xl xl:text-7xl"
              >
                Freshness Preserved. Nutrition Delivered.
              </motion.h1>
              <motion.p
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="mt-6 max-w-xl text-lg leading-relaxed text-dehy-cream/85"
              >
                Solar-powered dehydration technology that reduces post-harvest
                losses and delivers premium dried products to global markets.
              </motion.p>
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.15 }}
                className="mt-10 flex flex-wrap gap-4"
              >
                <Button
                  asChild
                  size="lg"
                  className="gap-2 bg-dehy-lime text-dehy-green hover:bg-dehy-cream"
                >
                  <Link href="/services">
                    <Package className="h-5 w-5" />
                    View Products
                  </Link>
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="gap-2 border-dehy-cream/40 text-dehy-cream hover:bg-dehy-cream/10 hover:text-dehy-cream"
                  onClick={() => contact?.openPartner()}
                >
                  Partner With Us
                  <ArrowRight className="h-5 w-5" />
                </Button>
              </motion.div>
            </div>
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative lg:col-span-5 lg:-mr-8"
            >
              <div className="aspect-[4/3] overflow-hidden rounded-2xl border border-dehy-cream/10 bg-dehy-cream/5 lg:aspect-square lg:rounded-3xl">
                <div className="absolute inset-0 flex items-center justify-center">
                  <Package className="h-28 w-28 text-dehy-cream/20" />
                  <p className="absolute bottom-12 text-sm text-dehy-cream/40">
                    Hero imagery placeholder
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
