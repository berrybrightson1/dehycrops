"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { User, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/sections/page-hero";
import { ExpandableText } from "@/components/ui/expandable-text";
import { MobileExpandList } from "@/components/ui/mobile-expand-list";
import { cardClasses, cn } from "@/lib/utils";
import teamData from "@/data/team.json";

export default function TeamPage() {
  return (
    <>
      <PageHero
        label="Our Team"
        title="Meet the People Behind Dehy Crops"
        description="Experts in agriculture, solar energy, finance, and sustainability."
      />

      <section className="border-y border-dehy-brown/10 bg-white py-10 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <MobileExpandList
            items={teamData.team}
            initialCount={2}
            expandLabel="View all team"
            gridClassName="grid gap-8 sm:grid-cols-2 lg:grid-cols-3"
            renderItem={(member, i) => (
              <motion.div
                key={member.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className={cn("group overflow-hidden", cardClasses)}
              >
                <div className="relative aspect-square flex items-center justify-center bg-dehy-cream/50">
                  {member.image ? (
                    <Image
                      src={member.image}
                      alt={member.name}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                  ) : (
                    <User className="h-24 w-24 text-dehy-brown/40" />
                  )}
                </div>
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-dehy-green">{member.name}</h3>
                  <p className="font-medium text-dehy-lime">{member.role}</p>
                  <ExpandableText text={member.bio} lineClamp={3} className="mt-3" />
                  {member.expertise && member.expertise.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-2">
                      {member.expertise.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-full bg-dehy-lime/15 px-3 py-1 text-xs font-medium text-dehy-green"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </motion.div>
            )}
          />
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
              Mentors
            </h2>
          </motion.div>
          <p className="mt-4 max-w-2xl text-dehy-green/80">
            We are grateful for the guidance of experienced advisors who support our mission.
          </p>
          <div className="mt-10 grid gap-6 sm:grid-cols-2">
            {teamData.mentors.map((mentor) => (
              <motion.div
                key={mentor.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className={cn("flex items-start gap-4 p-6 sm:p-7", cardClasses)}
              >
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-dehy-lime/15">
                  <User className="h-7 w-7 text-dehy-green" />
                </div>
                <div>
                  <p className="font-semibold text-dehy-green">{mentor.name}</p>
                  <p className="text-sm font-medium text-dehy-lime">{mentor.role}</p>
                  {mentor.bio && <p className="mt-2 text-sm text-dehy-green/75">{mentor.bio}</p>}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-dehy-green py-16 sm:py-24" data-dark-bg>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-display text-2xl font-bold text-dehy-cream sm:text-3xl">
            Get in Touch
          </h2>
          <p className="mt-2 text-dehy-cream/80">
            Have questions? We&apos;d love to hear from you.
          </p>
          <Button asChild size="lg" className="mt-8 gap-2 rounded-full bg-dehy-lime text-dehy-green hover:bg-dehy-cream">
            <Link href="/contact">
              Contact Us
              <ArrowRight className="h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>
    </>
  );
}
