"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Smartphone, ArrowRight, Bell, Truck, BarChart3 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/sections/page-hero";
import { cardClasses, cn } from "@/lib/utils";

const features = [
  {
    icon: Bell,
    title: "Real-time updates",
    description: "Get notified when your order is processed, shipped, or delivered.",
  },
  {
    icon: Truck,
    title: "Track orders",
    description: "Follow your dehydrated products from our facility to your door.",
  },
  {
    icon: BarChart3,
    title: "Market insights",
    description: "Access prices and demand trends to plan your harvest and sales.",
  },
];

export default function AppPage() {
  return (
    <>
      <PageHero
        label="Coming Soon"
        title="Dehy Crops Mobile App"
        description="We are building an app to connect farmers, buyers, and our team. Order tracking, updates, and our services—on the go."
        backHref="/services"
        backLabel="Back to Services"
      />

      <section className="border-y border-dehy-brown/10 bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mx-auto max-w-2xl text-center"
          >
            <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-2xl bg-dehy-lime/20">
              <Smartphone className="h-12 w-12 text-dehy-green" />
            </div>
            <h2 className="mt-6 font-display text-2xl font-bold text-dehy-green sm:text-3xl">
              One app for the whole value chain
            </h2>
            <p className="mt-4 text-dehy-green/80">
              Farmers, cooperatives, and buyers will be able to place orders, track shipments, and stay updated—all from their phones. We will announce the launch on our social channels and via email.
            </p>
          </motion.div>
          <div className="mt-16 grid gap-6 sm:grid-cols-3">
            {features.map((f, i) => {
              const Icon = f.icon;
              return (
                <motion.div
                  key={f.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className={cn("p-6 text-center", cardClasses)}
                >
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-dehy-lime/15">
                    <Icon className="h-6 w-6 text-dehy-green" />
                  </div>
                  <h3 className="mt-4 font-semibold text-dehy-green">{f.title}</h3>
                  <p className="mt-2 text-sm text-dehy-green/75">{f.description}</p>
                </motion.div>
              );
            })}
          </div>
          <div className="mt-12 text-center">
            <Button asChild size="lg" className="gap-2 bg-dehy-green text-dehy-cream hover:bg-dehy-green/90">
              <Link href="/contact">
                Get notified at launch
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
