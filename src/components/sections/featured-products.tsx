"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ReadMoreModal } from "@/components/ui/read-more-modal";
import { MobileExpandList } from "@/components/ui/mobile-expand-list";
import productsData from "@/data/products.json";
import { cardClasses, cn } from "@/lib/utils";
import { scrollReveal, scrollRevealLeft, viewport } from "@/lib/motion";

const products = productsData.products;

export function FeaturedProducts() {
  const [readMoreProduct, setReadMoreProduct] = useState<(typeof products)[0] | null>(null);

  return (
    <section className="bg-dehy-cream/60 py-12 sm:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={scrollRevealLeft}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          className="flex items-center gap-3"
        >
          <span className="h-1 w-12 rounded-full bg-dehy-lime" aria-hidden />
          <h2 className="font-display text-2xl font-bold tracking-tight text-dehy-green sm:text-4xl">
            Buy Nutritious Dehydrated Products from Us
          </h2>
        </motion.div>
        <p className="mt-3 max-w-2xl text-base text-dehy-green/80 sm:mt-4 sm:text-lg">
          Premium dehydrated ingredients for global markets. Export quality, long shelf life, consistent flavor.
        </p>
        <MobileExpandList
          items={products}
          initialCount={2}
          expandLabel="View 2 more products"
          className="mt-10 sm:mt-16"
          gridClassName="grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
          renderItem={(product, i) => {
            const slug = (product as { slug?: string }).slug ?? product.id;
            return (
              <motion.div
                key={product.id}
                variants={scrollReveal}
                initial="hidden"
                whileInView="visible"
                viewport={viewport}
                custom={i}
                className={cn("group flex flex-col overflow-hidden transition-opacity hover:opacity-95", cardClasses)}
              >
                <Link href={`/services/products/${slug}`} className="flex flex-1 flex-col">
                  <div className="relative aspect-[4/3] w-full bg-dehy-cream/50">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="font-semibold text-dehy-green">{product.name}</h3>
                    <p className="mt-1 text-sm text-dehy-green/70 line-clamp-2">{product.description}</p>
                  </div>
                </Link>
                <div className="px-6 pb-6">
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="gap-1.5 text-dehy-lime hover:bg-dehy-lime/10"
                    onClick={() => setReadMoreProduct(product)}
                  >
                    <FileText className="h-3.5 w-3.5" />
                    Read more
                  </Button>
                </div>
              </motion.div>
            );
          }}
        />
        <motion.div
          variants={scrollReveal}
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          className="mt-10"
        >
          <Button asChild variant="outline" size="sm" className="gap-2">
            <Link href="/shop">
              View All
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </motion.div>
      </div>

      {readMoreProduct && (
        <ReadMoreModal
          open={!!readMoreProduct}
          onOpenChange={(open) => !open && setReadMoreProduct(null)}
          title={readMoreProduct.name}
          subtitle={(readMoreProduct as { fullWriteup?: string }).fullWriteup ? readMoreProduct.category : undefined}
        >
          <p className="whitespace-pre-line text-sm leading-relaxed">
            {(readMoreProduct as { fullWriteup?: string }).fullWriteup || readMoreProduct.description}
          </p>
          <Button asChild size="sm" className="mt-6 gap-2 bg-dehy-green text-dehy-cream hover:bg-dehy-green/90">
            <Link href={`/services/products/${(readMoreProduct as { slug?: string }).slug ?? readMoreProduct.id}`} onClick={() => setReadMoreProduct(null)}>
              View product
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </Button>
        </ReadMoreModal>
      )}
    </section>
  );
}
