"use client";

import Link from "next/link";
import { Phone, Mail, MapPin } from "lucide-react";

export function ContactStrip() {
  return (
    <section className="bg-dehy-lime/25 py-6 sm:py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 text-center sm:grid-cols-3 sm:text-left">
          <div className="flex flex-col items-center gap-2 sm:flex-row sm:gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-dehy-green text-dehy-lime">
              <Phone className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm font-medium text-dehy-green/80">Call Us</p>
              <a
                href="tel:+17753519476"
                className="font-semibold text-dehy-green transition-colors hover:text-dehy-green/80"
              >
                +1 775 351 9476
              </a>
            </div>
          </div>
          <div className="flex flex-col items-center gap-2 sm:flex-row sm:gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-dehy-green text-dehy-lime">
              <Mail className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm font-medium text-dehy-green/80">Email Us</p>
              <Link
                href="/contact"
                className="font-semibold text-dehy-green transition-colors hover:text-dehy-green/80"
              >
                Get in touch
              </Link>
            </div>
          </div>
          <div className="flex flex-col items-center gap-2 sm:flex-row sm:gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-dehy-green text-dehy-lime">
              <MapPin className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm font-medium text-dehy-green/80">Visit Us</p>
              <span className="font-semibold text-dehy-green">Ghana</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
