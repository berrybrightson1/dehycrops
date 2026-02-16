"use client";

import { motion } from "framer-motion";
import { Award, Shield, Sun } from "lucide-react";
import { cardClasses, cn } from "@/lib/utils";
import certificationsData from "@/data/certifications.json";

export function CertificationsSection() {
  return (
    <section className="bg-dehy-green/5 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-center gap-3"
        >
          <span className="h-1 w-12 rounded-full bg-dehy-lime" />
          <h2 className="font-display text-2xl font-bold text-dehy-green sm:text-3xl">
            Standards & commitment
          </h2>
        </motion.div>
        <p className="mt-4 max-w-2xl text-dehy-green/80">
          Our processes and products are designed to meet the expectations of farmers, buyers, and regulators.
        </p>
        <div className="mt-12 grid gap-6 sm:grid-cols-3">
          {certificationsData.certifications.map((cert, i) => {
            const icons = [Award, Shield, Sun];
            const Icon = icons[i % icons.length];
            return (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className={cn("p-6 text-center", cardClasses)}
              >
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-dehy-lime/20">
                  <Icon className="h-6 w-6 text-dehy-green" />
                </div>
                <h3 className="mt-4 font-semibold text-dehy-green">{cert.name}</h3>
                <p className="mt-2 text-sm text-dehy-green/75">{cert.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
