"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import faqData from "@/data/faq.json";

export function FAQSection() {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <section className="border-y border-dehy-brown/10 bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
        <h2 className="font-display text-2xl font-bold text-dehy-green sm:text-3xl">
          Frequently asked questions
        </h2>
        <p className="mt-2 text-dehy-green/80">
          Quick answers about our process, products, and partnerships.
        </p>
        <ul className="mt-8 space-y-2">
          {faqData.faqs.map((faq) => (
            <li
              key={faq.id}
              className={cn(
                "rounded-xl border border-dehy-green/10 transition-colors",
                openId === faq.id && "border-dehy-lime/30 bg-dehy-cream/30"
              )}
            >
              <button
                type="button"
                onClick={() => setOpenId(openId === faq.id ? null : faq.id)}
                className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
              >
                <span className="font-medium text-dehy-green">{faq.question}</span>
                <ChevronDown
                  className={cn("h-5 w-5 shrink-0 text-dehy-lime transition-transform", openId === faq.id && "rotate-180")}
                />
              </button>
              <AnimatePresence initial={false}>
                {openId === faq.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="overflow-hidden"
                  >
                    <p className="border-t border-dehy-green/10 px-5 py-4 text-sm leading-relaxed text-dehy-green/85">
                      {faq.answer}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
