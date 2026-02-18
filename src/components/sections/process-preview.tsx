"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Truck, CheckCircle2, Sun, Package, Globe, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ReadMoreModal } from "@/components/ui/read-more-modal";
import { MobileExpandList } from "@/components/ui/mobile-expand-list";
import processData from "@/data/process.json";
import { cardClasses, cn } from "@/lib/utils";
import { scrollReveal, scrollRevealLeft, viewport } from "@/lib/motion";

const iconMap = {
  Truck,
  CheckCircle2,
  Sun,
  Package,
  Globe,
};

type Phase = (typeof processData.phases)[0];

export function ProcessPreview() {
  const phases = processData.phases.slice(0, 4);
  const [readMorePhase, setReadMorePhase] = useState<Phase | null>(null);

  return (
    <section className="relative overflow-hidden bg-[#FAF7F0] py-10 sm:py-20">
      {/* Subtle texture / depth */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-20%,rgba(26,77,46,0.06),transparent)]" aria-hidden />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-dehy-green/10 to-transparent" aria-hidden />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={scrollRevealLeft}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          className="mb-12 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between"
        >
          <div>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-dehy-lime">
              Our Process
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-dehy-green sm:text-4xl">
              How We Do Agricultural Work
            </h2>
            <p className="mt-3 max-w-xl text-base leading-relaxed text-dehy-green/70">
              A transparent, quality-controlled journey from harvest to your table.
            </p>
          </div>
          <Button
            asChild
            variant="default"
            className="shrink-0 gap-2 bg-dehy-green text-dehy-cream hover:bg-dehy-limeDark [&_svg]:text-dehy-cream"
          >
            <Link href="/services#process">
              Full Process
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </motion.div>

        <MobileExpandList
          items={phases}
          initialCount={2}
          expandLabel="View full process"
          gridClassName="grid gap-6 sm:grid-cols-2 lg:gap-8"
          renderItem={(phase, i) => {
            const Icon = iconMap[phase.icon as keyof typeof iconMap] || CheckCircle2;
            return (
              <motion.article
                key={phase.id}
                variants={scrollReveal}
                initial="hidden"
                whileInView="visible"
                viewport={viewport}
                custom={i}
                className={cn("group relative p-6 sm:p-7", cardClasses)}
              >
                <div className="flex gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-dehy-lime text-base font-bold text-dehy-green shadow-[0_2px_8px_rgba(140,198,63,0.35)]">
                    {phase.number}
                  </div>
                  <div className="min-w-0 flex-1 pt-0.5">
                    <div className="mb-2 flex h-9 w-9 items-center justify-center rounded-lg bg-dehy-green/8 text-dehy-green transition-colors group-hover:bg-dehy-lime/20">
                      <Icon className="h-4 w-4" strokeWidth={2} />
                    </div>
                    <h3 className="text-lg font-semibold tracking-tight text-dehy-green">
                      {phase.title}
                    </h3>
                    <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-dehy-green/70">
                      {phase.description}
                    </p>
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="mt-2 gap-1.5 text-dehy-lime hover:bg-dehy-lime/10"
                      onClick={() => setReadMorePhase(phase)}
                    >
                      <FileText className="h-3.5 w-3.5" />
                      Read more
                    </Button>
                  </div>
                </div>
              </motion.article>
            );
          }}
        />
      </div>

      {readMorePhase && (
        <ReadMoreModal
          open={!!readMorePhase}
          onOpenChange={(open) => !open && setReadMorePhase(null)}
          title={readMorePhase.title}
          subtitle={readMorePhase.subtitle}
        >
          <p className="text-sm leading-relaxed text-dehy-green/90">{readMorePhase.description}</p>
          {readMorePhase.details && readMorePhase.details.length > 0 && (
            <ul className="mt-4 list-inside list-disc space-y-1 text-sm text-dehy-green/80">
              {readMorePhase.details.map((d, j) => (
                <li key={j}>{d}</li>
              ))}
            </ul>
          )}
          <Button asChild size="sm" className="mt-6 gap-2 bg-dehy-green text-dehy-cream hover:bg-dehy-green/90">
            <Link href="/services#process" onClick={() => setReadMorePhase(null)}>
              Full process
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </Button>
        </ReadMoreModal>
      )}
    </section>
  );
}
