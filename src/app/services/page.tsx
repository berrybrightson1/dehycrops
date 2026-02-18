"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Sun,
  Leaf,
  Package,
  Handshake,
  ArrowRight,
  Truck,
  CheckCircle2,
  Globe,
  Smartphone,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { useContact } from "@/components/layout/layout-client";
import { PageHero } from "@/components/sections/page-hero";
import { ReadMoreModal } from "@/components/ui/read-more-modal";
import { MobileExpandList } from "@/components/ui/mobile-expand-list";
import { cardClasses, cn } from "@/lib/utils";
import servicesData from "@/data/services.json";
import productsData from "@/data/products.json";
import processData from "@/data/process.json";

const iconMap = {
  Sun,
  Leaf,
  Package,
  Handshake,
  Truck,
  CheckCircle2,
  Globe,
};

export default function ServicesPage() {
  const contact = useContact();
  const [readMoreService, setReadMoreService] = useState<typeof servicesData.services[0] | null>(null);
  const [readMorePhase, setReadMorePhase] = useState<typeof processData.phases[0] | null>(null);

  return (
    <>
      <PageHero
        label="What We Offer"
        title="Our Services"
        description="End-to-end solutions for farmers and buyers. From solar dehydration to bulk export, we support the full value chain with transparency, quality, and sustainability at every step."
      />

      <section className="border-y border-dehy-brown/10 bg-white py-10 sm:py-24" id="services">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-3"
          >
            <span className="h-1 w-12 rounded-full bg-dehy-lime" aria-hidden />
            <h2 className="font-display text-3xl font-bold tracking-tight text-dehy-green sm:text-4xl">
              We Offer Eco & Agriculture Services
            </h2>
          </motion.div>
          <p className="mt-4 max-w-2xl text-lg text-dehy-green/80">
            End-to-end solutions for farmers and buyers. Solar dehydration, processing, and export-ready supply.
          </p>
          <MobileExpandList
            items={servicesData.services}
            initialCount={2}
            expandLabel="View all services"
            gridClassName="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
            renderItem={(service, i) => {
              const Icon = iconMap[service.icon as keyof typeof iconMap] || Package;
              const outcome = (service as { outcome?: string }).outcome;
              return (
                <motion.article
                  key={service.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className={cn(
                    "group relative flex flex-col rounded-2xl border border-dehy-green/10 bg-white p-6 shadow-[0_1px_2px_rgba(26,77,46,0.06)] transition-shadow hover:shadow-[0_8px_30px_rgba(26,77,46,0.08)] sm:p-7"
                  )}
                >
                  <div className="absolute left-0 top-0 h-1 w-12 rounded-br bg-dehy-lime" aria-hidden />
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-dehy-lime/15">
                    <Icon className="h-7 w-7 text-dehy-green" />
                  </div>
                  <h3 className="mt-5 text-lg font-semibold text-dehy-green">{service.title}</h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-dehy-green/80">
                    {service.description}
                  </p>
                  {outcome && (
                    <p className="mt-3 text-xs font-medium text-dehy-lime">
                      {outcome}
                    </p>
                  )}
                  <Button
                    size="sm"
                    variant="outline"
                    className="mt-6 w-fit gap-2 border-dehy-green/20 text-dehy-green hover:bg-dehy-green/5 hover:border-dehy-lime/40"
                    onClick={() => setReadMoreService(service)}
                  >
                    Read more
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Button>
                </motion.article>
              );
            }}
          />
        </div>
      </section>

      <section className="bg-dehy-green/5 py-10 sm:py-24" id="process">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="flex items-center gap-3">
            <span className="h-1 w-12 rounded-full bg-dehy-lime" />
            <h2 className="font-display text-2xl font-bold text-dehy-green sm:text-3xl">
              Our Processing Pipeline
            </h2>
          </motion.div>
          <p className="mt-4 max-w-2xl text-dehy-green/80">
            Every product follows a rigorous, quality-controlled journey from harvest to premium, shelf-stable ingredients.
          </p>
          <MobileExpandList
            items={processData.phases}
            initialCount={2}
            expandLabel="View full process"
            gridClassName="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
            renderItem={(phase, i) => {
              const Icon = iconMap[phase.icon as keyof typeof iconMap] || CheckCircle2;
              return (
                <motion.div
                  key={phase.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.06 }}
                  className={cn("group relative overflow-hidden p-6 sm:p-7", cardClasses)}
                >
                  <div className="absolute left-0 top-0 h-1 w-12 rounded-br bg-dehy-lime" />
                  <div className="flex items-start justify-between">
                    <span className="text-2xl font-bold tabular-nums text-dehy-lime/80">{phase.number}</span>
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-dehy-lime/10">
                      <Icon className="h-5 w-5 text-dehy-green" />
                    </div>
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-dehy-green">{phase.title}</h3>
                  <p className="mt-1 text-sm font-medium text-dehy-lime">{phase.subtitle}</p>
                  <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-dehy-green/80">{phase.description}</p>
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="mt-3 w-fit gap-1 text-dehy-lime hover:bg-dehy-lime/10"
                    onClick={() => setReadMorePhase(phase)}
                  >
                    Read more
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Button>
                  <ul className="mt-4 space-y-1.5">
                    {phase.details.map((detail, j) => (
                      <li key={j} className="flex items-start gap-2 text-dehy-green/85">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-dehy-lime" />
                        <span className="text-xs leading-relaxed">{detail}</span>
                      </li>
                    ))}
                  </ul>
                </motion.div>
              );
            }}
          />
        </div>
      </section>

      <section className="border-y border-dehy-brown/10 bg-white py-10 sm:py-24" id="products">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="flex items-center gap-3">
            <span className="h-1 w-12 rounded-full bg-dehy-lime" />
            <h2 className="font-display text-2xl font-bold text-dehy-green sm:text-3xl">
              Products
            </h2>
          </motion.div>
          <p className="mt-4 max-w-2xl text-dehy-green/80">
            Premium dehydrated ingredients for B2B and retail. Export quality, long shelf life, consistent flavor.
          </p>
          <MobileExpandList
            items={productsData.products}
            initialCount={2}
            expandLabel="View all products"
            gridClassName="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
            renderItem={(product, i) => {
              const slug = (product as { slug?: string }).slug ?? product.id;
              return (
                <Link key={product.id} href={`/services/products/${slug}`}>
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05 }}
                    className={cn("overflow-hidden transition-opacity hover:opacity-95", cardClasses)}
                  >
                    <div className="relative h-36 w-full bg-dehy-cream/50">
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                      />
                    </div>
                    <div className="p-6">
                      <p className="text-xs font-medium uppercase tracking-wider text-dehy-lime">{product.category}</p>
                      <h3 className="mt-2 font-semibold text-dehy-green">{product.name}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-dehy-green/75">{product.description}</p>
                    </div>
                  </motion.div>
                </Link>
              );
            }}
          />
        </div>
      </section>

      <section className="bg-dehy-green py-10 sm:py-24" data-dark-bg>
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-6">
            <div>
              <h2 className="font-display text-2xl font-bold text-dehy-cream sm:text-3xl">
                Partner With Us
              </h2>
              <p className="mt-2 text-dehy-cream/80">
                Ready to explore solar dehydration or bulk supply? Get in touch.
              </p>
            </div>
            <div className="flex flex-wrap gap-4">
              <Button onClick={() => contact?.openPartner()} size="lg" className="gap-2 rounded-full bg-dehy-lime text-dehy-green hover:bg-dehy-cream">
                Partner With Us
                <ArrowRight className="h-5 w-5" />
              </Button>
              <Button asChild size="lg" variant="outline" className="rounded-full border-2 border-dehy-cream/40 text-dehy-cream hover:bg-dehy-cream/10">
                <Link href="/gallery">View Gallery</Link>
              </Button>
            </div>
          </div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-16 rounded-2xl border-2 border-dashed border-dehy-lime/40 bg-dehy-lime/5 p-8 text-center sm:p-10"
          >
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-dehy-lime/20">
              <Smartphone className="h-8 w-8 text-dehy-green" />
            </div>
            <h3 className="mt-4 font-display text-xl font-semibold text-dehy-green sm:text-2xl">
              Dehy Crops Mobile App — Coming Soon
            </h3>
            <p className="mt-2 max-w-xl mx-auto text-sm text-dehy-green/80">
              We are building a mobile app to connect farmers, buyers, and our team. Track orders, get updates, and access our services on the go.
            </p>
            <Button asChild size="sm" className="mt-6 gap-2 bg-dehy-green text-dehy-cream hover:bg-dehy-green/90">
              <Link href="/app">Learn more</Link>
            </Button>
          </motion.div>
        </div>
      </section>

      {readMoreService && (
        <ReadMoreModal
          open={!!readMoreService}
          onOpenChange={(open) => !open && setReadMoreService(null)}
          title={readMoreService.title}
          subtitle={(readMoreService as { outcome?: string }).outcome}
        >
          <p className="whitespace-pre-line text-sm leading-relaxed">
            {(readMoreService as { fullWriteup?: string }).fullWriteup || readMoreService.description}
          </p>
          <div className="mt-6">
            <Button asChild size="sm" className="gap-2 bg-dehy-green text-dehy-cream hover:bg-dehy-green/90">
              <Link href="/contact" onClick={() => setReadMoreService(null)}>
                Get in touch
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </Button>
          </div>
        </ReadMoreModal>
      )}

      {readMorePhase && (
        <ReadMoreModal
          open={!!readMorePhase}
          onOpenChange={(open) => !open && setReadMorePhase(null)}
          title={`${readMorePhase.number} ${readMorePhase.title}`}
          subtitle={readMorePhase.subtitle}
        >
          <p className="text-sm leading-relaxed text-dehy-green/90">{readMorePhase.description}</p>
          <ul className="mt-4 space-y-2">
            {readMorePhase.details.map((detail, j) => (
              <li key={j} className="flex items-start gap-2 text-sm text-dehy-green/85">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-dehy-lime" />
                <span>{detail}</span>
              </li>
            ))}
          </ul>
        </ReadMoreModal>
      )}
    </>
  );
}
