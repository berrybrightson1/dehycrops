"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { Leaf, Zap, Sun, Globe, Heart, ArrowRight, CheckCircle2, Award } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CertificationsSection } from "@/components/sections/certifications-section";
import { cardClasses, cn } from "@/lib/utils";

const stats = [
  { value: "2 Months+", label: "Shelf Life Extension", icon: Zap },
  { value: "40%", label: "Waste Reduction", icon: Leaf },
  { value: "500+", label: "Farmer Support", icon: Heart },
];

const aboutBullets = [
  "We offer a full range of services—from solar dehydration to bulk export.",
  "We have certified professionals and traceable, quality-controlled processes.",
];

const values = [
  {
    icon: Sun,
    title: "Sustainability First",
    description:
      "We use 100% solar power. No grid dependency, no emissions. Our technology works where the sun shines.",
  },
  {
    icon: Leaf,
    title: "Farmer-Centric",
    description:
      "Farmers are at the heart of what we do. Fair pricing, transparent partnerships, and shared value creation.",
  },
  {
    icon: Globe,
    title: "Export Quality",
    description:
      "Products that meet international standards. From Ghana to global markets, we deliver premium quality.",
  },
];

export default function AboutPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-dehy-green py-12 sm:py-28" data-dark-bg>
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_30%_20%,rgba(140,198,63,0.12),transparent_50%)]" aria-hidden />
        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-dehy-lime/20 to-transparent" aria-hidden />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-8 lg:items-end">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-7"
            >
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-dehy-lime">
                About Us
              </p>
              <div className="mt-4 flex items-baseline gap-3">
                <span className="h-1 w-10 shrink-0 rounded-full bg-dehy-lime sm:w-12" aria-hidden />
                <h1 className="font-display text-4xl font-bold tracking-tight text-dehy-cream sm:text-5xl lg:text-6xl">
                  Our Story
                </h1>
              </div>
              <p className="mt-8 max-w-xl text-lg leading-relaxed text-dehy-cream/90">
                Dehy Crops uses advanced solar technologies to solve food and vegetable waste. This project will break new ground in the agricultural sector for national and international recognition. We specialize in utilizing solar technologies to dry crops efficiently and effectively.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="hidden lg:block lg:col-span-5"
            >
              <div className="rounded-2xl border border-dehy-lime/20 bg-dehy-green/80 px-6 py-5 backdrop-blur-sm">
                <p className="text-sm font-medium text-dehy-lime">Mission in one line</p>
                <p className="mt-2 text-dehy-cream/90">
                  Preserve freshness. Support farmers. Deliver nutrition—powered by the sun.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section className="bg-dehy-green py-10 sm:py-24" data-dark-bg>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                <Image
                  src="/images/hero/slide-2.webp"
                  alt="Dehy Crops solar dehydration and farming"
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute bottom-4 left-4 rounded-lg bg-dehy-lime px-4 py-2 text-sm font-semibold text-dehy-green shadow-lg">
                  Award-Winning Approach
                </div>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <p className="text-xs font-semibold uppercase tracking-widest text-dehy-lime">About Us</p>
              <h2 className="mt-3 font-display text-2xl font-bold tracking-tight text-dehy-cream sm:text-3xl">
                We&apos;re Best Agriculture & Organic Farms
              </h2>
              <p className="mt-6 max-w-lg text-lg leading-relaxed text-dehy-cream/85">
                With a solid team comprising individuals with knowledge in Agriculture, Accounting, Statistics, Economics, and Industrial Research, a new future in agriculture with renewable energy sources is being brought to light. Dehy Crops is a subsidiary of B-X Squared Solar Systems, a solar-powered company in Ghana, West Africa.
              </p>
              <ul className="mt-8 space-y-4">
                {aboutBullets.map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-dehy-cream/90">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-dehy-lime" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-10 flex flex-wrap gap-4">
                <Button asChild size="lg" className="gap-2 rounded-full bg-dehy-lime text-dehy-green hover:bg-dehy-cream">
                  <Link href="#values">
                    Our Values
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="rounded-full border-2 border-dehy-cream/40 text-dehy-cream hover:bg-dehy-cream/10">
                  <Link href="/contact">Contact Us</Link>
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section id="mission" className="border-y border-dehy-brown/10 bg-white py-10 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="max-w-xl"
            >
              <h2 className="flex items-center gap-2 font-display text-2xl font-bold text-dehy-green sm:text-3xl">
                <span className="h-1 w-12 rounded-full bg-dehy-lime" />
                Our Mission
              </h2>
              <p className="mt-6 text-lg leading-relaxed text-dehy-green/85">
                Dehy Crops was founded to combat one of agriculture&apos;s biggest challenges: post-harvest loss. In Ghana and across Africa, millions of tons of fresh produce spoil before reaching markets each year. We saw an opportunity to turn surplus into value through solar-powered dehydration.
              </p>
              <p className="mt-4 text-lg leading-relaxed text-dehy-green/85">
                Our mission is simple: preserve freshness, deliver nutrition, and support farmers with technology that works with the sun. No grid dependency. No emissions. Just clean, sustainable food preservation that extends shelf life by months and creates new market opportunities.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-dehy-green shadow-xl"
            >
              <Image
                src="/images/hero/slide-2.webp"
                alt="Dehy Crops solar dehydration"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </motion.div>
          </div>
        </div>
      </section>

      <section className="bg-dehy-green/5 py-10 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-3"
          >
            <span className="h-1 w-12 rounded-full bg-dehy-lime" />
            <h2 className="font-display text-2xl font-bold text-dehy-green sm:text-3xl">
              Impact at a Glance
            </h2>
          </motion.div>
          <div className="mt-8 grid gap-4 sm:mt-12 sm:gap-6 sm:grid-cols-3">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={cn("p-5 sm:p-8", cardClasses)}
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-dehy-lime/15 sm:h-14 sm:w-14">
                  <stat.icon className="h-6 w-6 text-dehy-lime sm:h-7 sm:w-7" />
                </div>
                <p className="mt-4 text-2xl font-bold text-dehy-green sm:mt-6 sm:text-3xl">{stat.value}</p>
                <p className="mt-1 text-sm text-dehy-green/80 sm:text-base">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="values" className="border-y border-dehy-brown/10 bg-white py-10 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-3"
          >
            <span className="h-1 w-12 rounded-full bg-dehy-lime" />
            <h2 className="font-display text-2xl font-bold text-dehy-green sm:text-3xl">
              Our Values
            </h2>
          </motion.div>
          <div className="mt-8 grid gap-4 sm:mt-12 sm:gap-8 md:grid-cols-3">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className={cn("group relative overflow-hidden p-5 sm:p-8", cardClasses)}
              >
                <div className="absolute left-0 top-0 h-1 w-12 rounded-br bg-dehy-lime transition-all group-hover:w-16" />
                <v.icon className="relative h-10 w-10 text-dehy-green transition-colors group-hover:text-dehy-lime sm:h-12 sm:w-12" />
                <h3 className="relative mt-4 font-semibold text-dehy-green sm:mt-6 sm:text-base">{v.title}</h3>
                <p className="relative mt-2 text-sm text-dehy-green/80 sm:mt-3 sm:text-base">{v.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <CertificationsSection />

      <section className="border-y border-dehy-brown/10 bg-white py-10 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-3"
          >
            <span className="h-1 w-12 rounded-full bg-dehy-lime" />
            <h2 className="font-display text-2xl font-bold text-dehy-green sm:text-3xl">
              Awards & Recognitions
            </h2>
          </motion.div>
          <p className="mt-4 max-w-2xl text-dehy-green/80">
            Our work has been recognized by leading entrepreneurship and impact programs.
          </p>
          <div className="mt-8 grid gap-4 sm:mt-12 sm:gap-6 sm:grid-cols-2">
            {[
              { id: "sontag", href: "https://www.unr.edu/business/entrepreneurship/sontag-competition", title: "Finalists, 2024 Sontag Competition", subtitle: "University of Nevada, Reno — Sontag Entrepreneurship Competition" },
              { id: "launch", href: "https://www.unr.edu/business/entrepreneurship/launch-nevada", title: "Winners, Launch Nevada 2025", subtitle: "Socially Responsible Business — University of Nevada, Reno" },
            ].map((award) => (
              <motion.a
                key={award.id}
                href={award.href}
                target="_blank"
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className={cn("group flex items-start gap-3 p-4 sm:gap-4 sm:p-6", cardClasses)}
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-dehy-lime/20 sm:h-14 sm:w-14">
                  <Award className="h-6 w-6 text-dehy-green sm:h-7 sm:w-7" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-semibold text-sm text-dehy-green group-hover:text-dehy-lime sm:text-base">{award.title}</h3>
                  <p className="mt-0.5 text-xs text-dehy-green/80 sm:mt-1 sm:text-sm">{award.subtitle}</p>
                </div>
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-dehy-green py-10 sm:py-24" data-dark-bg>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-6">
            <div>
              <h2 className="font-display text-2xl font-bold text-dehy-cream sm:text-3xl">
                Ready to work with us?
              </h2>
              <p className="mt-2 text-dehy-cream/80">
                Explore our services or meet the team behind Dehy Crops.
              </p>
            </div>
            <div className="flex flex-wrap gap-4">
              <Button asChild size="lg" className="gap-2 rounded-full bg-dehy-lime text-dehy-green hover:bg-dehy-cream">
                <Link href="/team">
                  Meet Our Team
                  <ArrowRight className="h-5 w-5" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="rounded-full border-2 border-dehy-cream/40 text-dehy-cream hover:bg-dehy-cream/10">
                <Link href="/services">Explore Services</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
