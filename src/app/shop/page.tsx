"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PageHero } from "@/components/sections/page-hero";
import { ReadMoreModal } from "@/components/ui/read-more-modal";
import { MobileExpandList } from "@/components/ui/mobile-expand-list";
import { useContact } from "@/components/layout/layout-client";
import { cardClasses, cn } from "@/lib/utils";
import productsData from "@/data/products.json";

export default function ShopPage() {
  const contact = useContact();
  const [readMoreProduct, setReadMoreProduct] = useState<(typeof productsData.products)[0] | null>(null);
  const products = productsData.products;

  return (
    <>
      <PageHero
        label="Shop"
        title="Buy Nutritious Dehydrated Products from Us"
        description="Premium dehydrated ingredients for domestic and export. Traceable, quality-controlled, and ready to order."
        backHref="/"
        backLabel="Back to Home"
      />

      <section className="border-y border-dehy-brown/10 bg-white py-10 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <MobileExpandList
            items={products}
            initialCount={2}
            expandLabel="View all products"
            gridClassName="grid gap-8 sm:grid-cols-2 lg:grid-cols-2"
            renderItem={(product) => {
              const slug = (product as { slug?: string }).slug ?? product.id;
              const fullWriteup = (product as { fullWriteup?: string }).fullWriteup;
              return (
                <article
                  key={product.id}
                  className={cn("flex flex-col overflow-hidden rounded-2xl border border-dehy-green/10 bg-white shadow-[0_1px_2px_rgba(26,77,46,0.06)] transition-shadow hover:shadow-[0_8px_30px_rgba(26,77,46,0.08)]", "sm:flex-row")}
                >
                  <Link href={`/services/products/${slug}`} className="relative block h-48 w-full shrink-0 sm:h-auto sm:w-64">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      className="object-cover"
                      sizes="(max-width: 640px) 100vw, 320px"
                    />
                  </Link>
                  <div className="flex flex-1 flex-col p-6 sm:p-7">
                    <p className="text-xs font-medium uppercase tracking-wider text-dehy-lime">{product.category}</p>
                    <h2 className="mt-2 font-display text-xl font-semibold text-dehy-green">{product.name}</h2>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-dehy-green/80">
                      {product.description}
                    </p>
                    <div className="mt-4 flex flex-wrap gap-3">
                      <Button
                        type="button"
                        size="sm"
                        variant="outline"
                        className="gap-2 border-dehy-green/20 text-dehy-green hover:bg-dehy-green/5"
                        onClick={() => setReadMoreProduct(product)}
                      >
                        <FileText className="h-3.5 w-3.5" />
                        Read full writeup
                      </Button>
                      <Button
                        asChild
                        size="sm"
                        className="gap-2 bg-dehy-green text-dehy-cream hover:bg-dehy-green/90"
                      >
                        <Link href="/contact" onClick={() => contact?.openContact(`Quote: ${product.name}`)}>
                          Request quote
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      </Button>
                    </div>
                  </div>
                </article>
              );
            }}
          />
        </div>
      </section>

      {readMoreProduct && (
        <ReadMoreModal
          open={!!readMoreProduct}
          onOpenChange={(open) => !open && setReadMoreProduct(null)}
          title={readMoreProduct.name}
          subtitle={readMoreProduct.category}
        >
          <p className="whitespace-pre-line text-sm leading-relaxed">
            {(readMoreProduct as { fullWriteup?: string }).fullWriteup || readMoreProduct.description}
          </p>
          <div className="mt-6">
            <Button
              size="sm"
              className="gap-2 bg-dehy-green text-dehy-cream hover:bg-dehy-green/90"
              onClick={() => {
                contact?.openContact(`Quote: ${readMoreProduct.name}`);
                setReadMoreProduct(null);
              }}
            >
              Request a quote
              <ArrowRight className="h-3.5 w-3.5" />
            </Button>
          </div>
        </ReadMoreModal>
      )}
    </>
  );
}
