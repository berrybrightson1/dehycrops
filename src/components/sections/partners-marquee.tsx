"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Marquee } from "@/components/ui/marquee";
import { cardClasses, cn } from "@/lib/utils";
import partnersData from "@/data/partners.json";
import { scrollReveal, viewport } from "@/lib/motion";

export function PartnersMarquee() {
  const partners = partnersData.partners;

  return (
    <section className="border-y border-dehy-brown/10 bg-dehy-cream/50 py-12 sm:py-16">
      <motion.div
        variants={scrollReveal}
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        className="mb-8 text-center"
      >
        <p className="section-label">Trusted By</p>
        <h2 className="mt-1 font-display text-xl font-semibold text-dehy-green sm:text-2xl">
          Our Partners
        </h2>
      </motion.div>
      <Marquee speed={25} direction="left">
        {partners.map((partner) => (
          <div
            key={partner.id}
            className={cn(
              "flex shrink-0 items-center justify-center px-10 py-5",
              cardClasses
            )}
          >
            {(partner as { logo?: string | null }).logo ? (
              <div className="relative h-12 w-32 sm:h-14 sm:w-40">
                <Image
                  src={(partner as { logo: string }).logo}
                  alt={partner.name}
                  fill
                  className="object-contain object-center"
                  sizes="160px"
                />
              </div>
            ) : (
              <span className="whitespace-nowrap text-sm font-medium text-dehy-green/70">
                {partner.name}
              </span>
            )}
          </div>
        ))}
      </Marquee>
    </section>
  );
}
