"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { MapPin, Phone, MessageCircle, Mail, Clock, Send, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useContact } from "@/components/layout/layout-client";
import { PageHero } from "@/components/sections/page-hero";
import { FAQSection } from "@/components/sections/faq-section";
import { cardClasses, cn } from "@/lib/utils";

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "dehycrops@gmail.com",
    href: "mailto:dehycrops@gmail.com",
  },
  {
    icon: MapPin,
    label: "Address",
    value: "Ghana",
    href: null,
  },
  {
    icon: Phone,
    label: "Phone",
    value: "054 605 9061",
    href: "tel:+233546059061",
  },
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: "054 605 9061",
    href: "https://wa.me/233546059061",
  },
];

export default function ContactPage() {
  const contact = useContact();

  return (
    <>
      <PageHero
        label="Contact Us"
        title="Get in Touch"
        description="Have questions about our services, products, or partnerships? We would love to hear from you. Send us a message or reach out directly."
      />

      <section className="border-y border-dehy-brown/10 bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="flex items-center gap-2 font-display text-xl font-bold text-dehy-green sm:text-2xl">
                <span className="h-1 w-10 rounded-full bg-dehy-lime" />
                Contact Information
              </h2>
              <div className="mt-8 space-y-6">
                {contactInfo.map((item) => (
                  <div key={item.label} className={cn("flex items-start gap-4 p-5 sm:p-6", cardClasses)}>
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-dehy-lime/15">
                      <item.icon className="h-6 w-6 text-dehy-green" />
                    </div>
                    <div>
                      <p className="font-semibold text-dehy-green">{item.label}</p>
                      {item.href ? (
                        <a
                          href={item.href}
                          target={item.href.startsWith("http") ? "_blank" : undefined}
                          rel={item.href.startsWith("http") ? "noopener noreferrer" : undefined}
                          className="text-dehy-green/85 transition-colors hover:text-dehy-lime"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p className="text-dehy-green/85">{item.value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div className={cn("mt-8 p-6 sm:p-7", cardClasses, "bg-dehy-green/5")}>
                <div className="flex items-center gap-2">
                  <Clock className="h-5 w-5 text-dehy-lime" />
                  <span className="font-semibold text-dehy-green">Response Time</span>
                </div>
                <p className="mt-2 text-sm text-dehy-green/80">
                  All enquiries go to dehycrops@gmail.com or WhatsApp (054 605 9061). We typically respond within 24 hours.
                </p>
              </div>

              <Button
                size="lg"
                className="mt-8 gap-2 rounded-full bg-dehy-green text-dehy-cream hover:bg-dehy-green/90"
                onClick={() => contact?.openContact()}
              >
                <Send className="h-5 w-5" />
                Send a Message
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="flex items-center gap-2 font-display text-xl font-bold text-dehy-green sm:text-2xl">
                <span className="h-1 w-10 rounded-full bg-dehy-lime" />
                Find Us
              </h2>
              <div className={cn("mt-8 overflow-hidden", cardClasses)}>
                <div className="aspect-video flex flex-col items-center justify-center text-dehy-green/50">
                  <MapPin className="h-16 w-16" />
                  <span className="mt-2 text-sm">Map placeholder</span>
                  <p className="mt-1 text-xs text-dehy-green/40">
                    Add Google Maps embed with desaturated styling
                  </p>
                </div>
              </div>
              <p className="mt-4 text-sm text-dehy-green/70">
                A custom styled Google Map can be integrated here to match the site theme.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      <FAQSection />

      <section className="bg-dehy-green py-16 sm:py-24" data-dark-bg>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-display text-2xl font-bold text-dehy-cream sm:text-3xl">
            Ready to partner?
          </h2>
          <p className="mt-2 text-dehy-cream/80">
            Open the partner form or explore our services.
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Button
              onClick={() => contact?.openPartner()}
              size="lg"
              className="gap-2 rounded-full bg-dehy-lime text-dehy-green hover:bg-dehy-cream"
            >
              Partner With Us
              <ArrowRight className="h-5 w-5" />
            </Button>
            <Button asChild size="lg" variant="outline" className="rounded-full border-2 border-dehy-cream/40 text-dehy-cream hover:bg-dehy-cream/10">
              <Link href="/services">Explore Services</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
