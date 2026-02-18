"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, TrendingUp, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ReadMoreModal } from "@/components/ui/read-more-modal";
import { MobileExpandList } from "@/components/ui/mobile-expand-list";
import { cardClasses, cn } from "@/lib/utils";
import caseStudiesData from "@/data/case-studies.json";

type Study = (typeof caseStudiesData.caseStudies)[0];

export function CaseStudiesSection() {
  const [readMoreStudy, setReadMoreStudy] = useState<Study | null>(null);
  const studies = caseStudiesData.caseStudies;

  return (
    <section className="border-y border-dehy-brown/10 bg-white py-12 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-center gap-3"
        >
          <span className="h-1 w-12 rounded-full bg-dehy-lime" />
          <h2 className="font-display text-2xl font-bold text-dehy-green sm:text-3xl">
            Success stories
          </h2>
        </motion.div>
        <p className="mt-3 max-w-2xl text-sm text-dehy-green/80 sm:mt-4 sm:text-base">
          How farmers and buyers are turning surplus into value with solar dehydration.
        </p>
        <MobileExpandList
          items={studies}
          initialCount={1}
          expandLabel="View 2 more stories"
          className="mt-10 sm:mt-12"
          gridClassName="grid gap-6 md:grid-cols-3"
          renderItem={(study, i) => (
            <motion.article
              key={study.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className={cn("flex flex-col p-6", cardClasses)}
            >
              <p className="text-xs font-medium uppercase tracking-wider text-dehy-lime">{study.location}</p>
              <h3 className="mt-2 font-semibold text-dehy-green">{study.title}</h3>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-dehy-green/75 line-clamp-3">{study.outcome}</p>
              <div className="mt-4 flex flex-wrap items-center gap-2">
                <div className="flex items-center gap-2 text-dehy-lime">
                  <TrendingUp className="h-4 w-4" />
                  <span className="text-xs font-medium">{study.metric}</span>
                </div>
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="gap-1.5 text-dehy-lime hover:bg-dehy-lime/10"
                  onClick={() => setReadMoreStudy(study)}
                >
                  <FileText className="h-3.5 w-3.5" />
                  Read more
                </Button>
              </div>
            </motion.article>
          )}
        />
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-10"
        >
          <Button asChild variant="outline" size="sm" className="gap-2">
            <Link href="/contact">
              Share your story
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </motion.div>
      </div>

      {readMoreStudy && (
        <ReadMoreModal
          open={!!readMoreStudy}
          onOpenChange={(open) => !open && setReadMoreStudy(null)}
          title={readMoreStudy.title}
          subtitle={readMoreStudy.location}
        >
          <p className="whitespace-pre-line text-sm leading-relaxed text-dehy-green/90">
            {(readMoreStudy as { fullStory?: string }).fullStory || readMoreStudy.outcome}
          </p>
          {readMoreStudy.metric && (
            <p className="mt-4 flex items-center gap-2 text-dehy-lime">
              <TrendingUp className="h-4 w-4" />
              <span className="text-sm font-medium">{readMoreStudy.metric}</span>
            </p>
          )}
        </ReadMoreModal>
      )}
    </section>
  );
}
