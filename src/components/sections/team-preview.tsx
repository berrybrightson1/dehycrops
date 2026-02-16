"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { User } from "lucide-react";
import teamData from "@/data/team.json";
import { scrollReveal, viewport } from "@/lib/motion";

const team = teamData.team.slice(0, 4);

export function TeamPreview() {
  return (
    <section className="bg-dehy-green py-24 sm:py-32" data-dark-bg>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={scrollReveal}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          className="text-center"
        >
          <h2 className="font-display text-3xl font-bold tracking-tight text-dehy-cream sm:text-4xl">
            We Have Lots Of Experience
          </h2>
          <p className="mt-2 text-lg text-dehy-cream/80">
            Meet Our Team
          </p>
        </motion.div>
        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {team.map((member, i) => (
            <motion.div
              key={member.id}
              variants={scrollReveal}
              initial="hidden"
              whileInView="visible"
              viewport={viewport}
              custom={i}
              className="rounded-2xl bg-dehy-green/80 p-8 text-center shadow-xl ring-1 ring-dehy-cream/10"
            >
              <div className="relative mx-auto aspect-square w-32 overflow-hidden rounded-full bg-dehy-cream/10">
                {member.image ? (
                  <Image
                    src={member.image}
                    alt={member.name}
                    fill
                    className="object-cover"
                    sizes="128px"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center">
                    <User className="h-12 w-12 text-dehy-cream/60" />
                  </div>
                )}
              </div>
              <h3 className="mt-6 text-lg font-semibold text-dehy-cream">
                {member.name}
              </h3>
              <p className="mt-1 text-sm text-dehy-cream/70">
                {member.role}
              </p>
              <Link
                href="/team"
                className="mt-4 inline-block text-sm font-medium text-dehy-lime transition-colors hover:text-dehy-cream"
              >
                View profile
              </Link>
            </motion.div>
          ))}
        </div>
        <motion.div
          variants={scrollReveal}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          className="mt-12 text-center"
        >
          <Link
            href="/team"
            className="inline-flex items-center gap-2 rounded-lg border border-dehy-cream/40 px-6 py-3 text-dehy-cream transition-colors hover:bg-dehy-cream/10"
          >
            Meet Our Team
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
