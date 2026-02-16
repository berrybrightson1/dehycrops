"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, ArrowRight, User, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { scrollReveal, viewport } from "@/lib/motion";
import { cn } from "@/lib/utils";
import teamData from "@/data/team.json";

const aboutImage = "/images/hero/slide-2.webp";

const bullets = [
  "We offer a full range of services—from solar dehydration to bulk export.",
  "We have certified professionals and traceable, quality-controlled processes.",
];

const team = teamData.team.slice(0, 4);

const options = [
  { id: "about" as const, label: "About Us" },
  { id: "team" as const, label: "Meet Our Team" },
];

export function AboutTeamSection() {
  const [selected, setSelected] = useState<"about" | "team">("about");
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const currentLabel = options.find((o) => o.id === selected)?.label ?? options[0].label;

  return (
    <section className="bg-dehy-green py-24 sm:py-32" data-dark-bg>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center sm:flex-row sm:justify-between sm:items-end gap-6 mb-12">
          <h2 className="font-display text-3xl font-bold tracking-tight text-dehy-cream sm:text-4xl">
            About & Team
          </h2>
          <div className="relative w-full sm:w-auto" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setDropdownOpen((o) => !o)}
              className="flex w-full items-center justify-between gap-2 rounded-xl border border-dehy-cream/30 bg-dehy-green/80 px-5 py-3 text-left text-dehy-cream shadow-lg transition-colors hover:border-dehy-lime/50 hover:bg-dehy-cream/10 sm:w-[220px]"
            >
              <span className="font-medium">{currentLabel}</span>
              <ChevronDown className={cn("h-5 w-5 shrink-0 transition-transform", dropdownOpen && "rotate-180")} />
            </button>
            <AnimatePresence>
              {dropdownOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.15 }}
                  className="absolute right-0 top-full z-20 mt-2 w-full min-w-[220px] rounded-xl border border-dehy-cream/20 bg-dehy-green py-1 shadow-xl sm:right-0"
                >
                  {options.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => {
                        setSelected(opt.id);
                        setDropdownOpen(false);
                      }}
                      className={cn(
                        "block w-full px-5 py-3 text-left text-sm font-medium transition-colors",
                        selected === opt.id
                          ? "bg-dehy-lime/20 text-dehy-lime"
                          : "text-dehy-cream/90 hover:bg-dehy-cream/10 hover:text-dehy-cream"
                      )}
                    >
                      {opt.label}
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {selected === "about" ? (
            <motion.div
              key="about"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.2 }}
              className="grid gap-12 lg:grid-cols-2 lg:items-center"
            >
              <motion.div variants={scrollReveal} initial="hidden" whileInView="visible" viewport={viewport} className="relative">
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                  <Image
                    src={aboutImage}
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
              <motion.div variants={scrollReveal} initial="hidden" whileInView="visible" viewport={viewport}>
                <p className="text-xs font-semibold uppercase tracking-widest text-dehy-lime">About Us</p>
                <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-dehy-cream sm:text-3xl">
                  We&apos;re Best Agriculture & Organic Farms
                </h3>
                <p className="mt-6 max-w-lg text-lg leading-relaxed text-dehy-cream/85">
                  Our approach combines traditional agricultural wisdom with modern solar technology. The result: less waste, more value, and a sustainable supply chain.
                </p>
                <ul className="mt-8 space-y-4">
                  {bullets.map((item, i) => (
                    <li key={i} className="flex items-start gap-3 text-dehy-cream/90">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-dehy-lime" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-10 flex flex-wrap gap-4">
                  <Button asChild size="lg" className="gap-2 bg-dehy-lime text-dehy-green hover:bg-dehy-cream">
                    <Link href="/about">Learn More <ArrowRight className="h-4 w-4" /></Link>
                  </Button>
                  <Button asChild size="lg" variant="outline" className="border-dehy-cream/40 text-dehy-cream hover:bg-dehy-cream/10">
                    <Link href="/contact">Contact Us</Link>
                  </Button>
                </div>
              </motion.div>
            </motion.div>
          ) : (
            <motion.div
              key="team"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.2 }}
            >
              <p className="text-center text-dehy-cream/80 mb-12">We have lots of experience. Meet the people behind Dehy Crops.</p>
              <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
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
                        <Image src={member.image} alt={member.name} fill className="object-cover" sizes="128px" />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center">
                          <User className="h-12 w-12 text-dehy-cream/60" />
                        </div>
                      )}
                    </div>
                    <h3 className="mt-6 text-lg font-semibold text-dehy-cream">{member.name}</h3>
                    <p className="mt-1 text-sm text-dehy-cream/70">{member.role}</p>
                    <Link href="/team" className="mt-4 inline-block text-sm font-medium text-dehy-lime transition-colors hover:text-dehy-cream">
                      View profile
                    </Link>
                  </motion.div>
                ))}
              </div>
              <motion.div variants={scrollReveal} initial="hidden" whileInView="visible" viewport={viewport} className="mt-12 text-center">
                <Link
                  href="/team"
                  className="inline-flex items-center gap-2 rounded-lg border border-dehy-cream/40 px-6 py-3 text-dehy-cream transition-colors hover:bg-dehy-cream/10"
                >
                  Meet Our Team
                </Link>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
