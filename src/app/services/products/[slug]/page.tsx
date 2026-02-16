"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/sections/page-hero";
import { useContact } from "@/components/layout/layout-client";
import productsData from "@/data/products.json";

export default function ProductDetailPage() {
  const params = useParams();
  const contact = useContact();
  const slug = params.slug as string;
  const product = productsData.products.find((p) => (p as { slug?: string }).slug === slug);

  if (!product) {
    return (
      <section className="min-h-[50vh] flex flex-col items-center justify-center px-4 py-20">
        <p className="text-dehy-green/80">Product not found.</p>
        <Button asChild className="mt-4">
          <Link href="/services">View all products</Link>
        </Button>
      </section>
    );
  }

  const p = product as typeof product & { slug: string };

  return (
    <>
      <PageHero
        label={p.category}
        title={p.name}
        description={p.description}
      />
    <section className="border-y border-dehy-brown/10 bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <Button variant="ghost" size="sm" className="mb-6 gap-2 text-dehy-green hover:bg-dehy-green/10" asChild>
          <Link href="/services#products">
            <ArrowLeft className="h-4 w-4" />
            Back to products
          </Link>
        </Button>

        <div className="grid gap-10 md:grid-cols-2 md:gap-12">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-dehy-cream/50 border border-dehy-green/10">
            <Image
              src={p.image}
              alt={p.name}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
              priority
            />
          </div>
          <div>
            <p className="text-xs font-medium uppercase tracking-wider text-dehy-lime">{p.category}</p>
            <h1 className="mt-2 font-display text-3xl font-bold text-dehy-green sm:text-4xl">
              {p.name}
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-dehy-green/85">
              {p.description}
            </p>
            <p className="mt-4 text-sm text-dehy-green/70">
              Export quality, long shelf life. Suitable for B2B and retail. Contact us for MOQ, pricing, and documentation.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Button
                size="lg"
                className="gap-2 bg-dehy-green text-dehy-cream hover:bg-dehy-green/90"
                onClick={() => contact?.openContact(`Quote request: ${p.name}`)}
              >
                <FileText className="h-5 w-5" />
                Request a quote
              </Button>
              <Button asChild size="lg" variant="outline" className="gap-2">
                <Link href="/contact">
                  Contact us
                  <ArrowLeft className="h-4 w-4 rotate-180" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
    </>
  );
}
