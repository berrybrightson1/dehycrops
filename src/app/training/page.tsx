"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { GraduationCap, Users, Calendar, BookOpen, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/sections/page-hero";
import { cardClasses, cn } from "@/lib/utils";

const offerings = [
  {
    icon: GraduationCap,
    title: "Solar dehydration workshops",
    description: "Hands-on training on operating and maintaining solar dehydration units. For farmers, cooperatives, and technicians who want to run their own or partner with us.",
  },
  {
    icon: BookOpen,
    title: "Quality & handling",
    description: "Best practices for harvest timing, sorting, and handling to minimize loss and maximize dried product quality. Suitable for aggregators and extension workers.",
  },
  {
    icon: Calendar,
    title: "Capacity-building programs",
    description: "We offer tailored workshops and programs for cooperatives, NGOs, and institutions. Topics can include post-harvest management, value addition, and market linkages.",
  },
];

export default function TrainingPage() {
  return (
    <>
      <PageHero
        label="Learn With Us"
        title="Training & Capacity Building"
        description="We offer training and workshops on solar dehydration, quality handling, and post-harvest management. Build skills and scale impact."
        backHref="/services"
        backLabel="Back to Services"
      />

      <section className="border-y border-dehy-brown/10 bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-3"
          >
            <span className="h-1 w-12 rounded-full bg-dehy-lime" />
            <h2 className="font-display text-2xl font-bold text-dehy-green sm:text-3xl">
              What We Offer
            </h2>
          </motion.div>
          <p className="mt-4 max-w-2xl text-dehy-green/80">
            From one-day workshops to longer capacity-building programs, we help farmers and partners get the most out of solar dehydration and reduce post-harvest loss.
          </p>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {offerings.map((offering, i) => {
              const Icon = offering.icon;
              return (
                <motion.article
                  key={offering.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className={cn("flex flex-col p-6 sm:p-7", cardClasses)}
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-dehy-lime/15">
                    <Icon className="h-7 w-7 text-dehy-green" />
                  </div>
                  <h3 className="mt-5 font-display text-lg font-semibold text-dehy-green">{offering.title}</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-dehy-green/80">{offering.description}</p>
                  <Button asChild size="sm" variant="outline" className="mt-6 w-fit gap-2 border-dehy-green/30 text-dehy-green hover:bg-dehy-green/10">
                    <Link href="/contact?subject=Training">
                      Inquire about training
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </Button>
                </motion.article>
              );
            })}
          </div>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mt-16 flex flex-wrap items-center gap-6 rounded-2xl border border-dehy-green/10 bg-dehy-cream/30 p-8"
          >
            <Users className="h-12 w-12 text-dehy-green" />
            <div>
              <p className="font-semibold text-dehy-green">Custom programs</p>
              <p className="text-sm text-dehy-green/80">We can design workshops for your cooperative, institution, or region. Tell us your goals and we will propose a plan.</p>
            </div>
            <Button asChild className="gap-2 bg-dehy-green text-dehy-cream hover:bg-dehy-green/90">
              <Link href="/contact?subject=Training%20program">
                Request a program
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </>
  );
}
