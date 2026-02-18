"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Briefcase, ArrowRight, Sun, Sprout, Users } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/sections/page-hero";
import { cardClasses, cn } from "@/lib/utils";

const roles = [
  {
    icon: Sun,
    title: "Dehydrator operators",
    description: "Run and maintain our solar dehydration units. Training provided. Reliable, hands-on work in a growing agri-tech company.",
  },
  {
    icon: Sprout,
    title: "Farm workers",
    description: "Support sourcing, quality inspection, and handling of produce at our facility and partner farms. Full-time and seasonal roles.",
  },
  {
    icon: Briefcase,
    title: "Company & farm recruitment",
    description: "We are recruiting across operations, quality control, and logistics. Join a team that is reducing post-harvest loss and supporting farmers.",
  },
];

export default function CareersPage() {
  return (
    <>
      <PageHero
        label="Join Us"
        title="Careers at Dehy Crops"
        description="We need workers for farm operations, dehydrator operations, and company roles. Help us build a sustainable food system powered by the sun."
        backHref="/"
        backLabel="Back to Home"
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
              Open Roles
            </h2>
          </motion.div>
          <p className="mt-4 max-w-2xl text-dehy-green/80">
            We are growing our team. Whether you want to run dehydrators, work on the farm, or join our company in operations and quality—we want to hear from you.
          </p>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {roles.map((role, i) => {
              const Icon = role.icon;
              return (
                <motion.article
                  key={role.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className={cn("flex flex-col p-6 sm:p-7", cardClasses)}
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-dehy-lime/15">
                    <Icon className="h-7 w-7 text-dehy-green" />
                  </div>
                  <h3 className="mt-5 font-display text-lg font-semibold text-dehy-green">{role.title}</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-dehy-green/80">{role.description}</p>
                  <Button asChild size="sm" className="mt-6 w-fit gap-2 bg-dehy-green text-dehy-cream hover:bg-dehy-green/90">
                    <Link href="/contact?subject=Career">
                      Apply or inquire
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
            className="mt-16 flex flex-wrap items-center justify-center gap-4 rounded-2xl border border-dehy-green/10 bg-dehy-cream/30 p-8"
          >
            <Users className="h-10 w-10 text-dehy-green" />
            <div>
              <p className="font-semibold text-dehy-green">No formal posting yet?</p>
              <p className="text-sm text-dehy-green/80">Send us your interest and we will get back to you when we have a match.</p>
            </div>
            <Button asChild className="gap-2 bg-dehy-green text-dehy-cream hover:bg-dehy-green/90">
              <Link href="/contact?subject=Career%20inquiry">Contact us</Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </>
  );
}
