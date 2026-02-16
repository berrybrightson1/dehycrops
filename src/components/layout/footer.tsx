"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { MapPin, Phone, MessageCircle, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";

const footerLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/team", label: "Team" },
  { href: "/services", label: "Services" },
  { href: "/projects", label: "Projects" },
  { href: "/gallery", label: "Media Gallery" },
  { href: "/blog", label: "News" },
  { href: "/contact", label: "Contact" },
];

export function Footer() {
  const [email, setEmail] = useState("");
  const [newsletterLoading, setNewsletterLoading] = useState(false);

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setNewsletterLoading(true);
    try {
      await new Promise((r) => setTimeout(r, 600));
      setEmail("");
      toast.success("Thanks for subscribing", {
        description: "We'll send updates on new products and harvest seasons.",
      });
    } catch {
      toast.error("Something went wrong. Try again later.");
    } finally {
      setNewsletterLoading(false);
    }
  };

  return (
    <footer className="border-t border-dehy-brown/20 bg-dehy-green text-dehy-cream" data-dark-bg>
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Image
              src="/DEHYCrops_logo.png"
              alt="Dehy Crops"
              width={130}
              height={44}
              className="h-9 w-auto brightness-0 invert"
            />
            <p className="mt-4 text-sm text-dehy-cream/80">
              <strong className="text-dehy-cream">What we do:</strong> Solar-powered
              dehydration for sustainable agriculture. We preserve surplus crops, support farmers, and deliver export-quality dried products.
            </p>
          </div>

          <div>
            <h3 className="text-lg font-semibold">Quick Links</h3>
            <ul className="mt-2 space-y-2">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-dehy-cream/80 transition-colors hover:text-dehy-lime"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold">Contact</h3>
            <ul className="mt-2 space-y-3 text-sm text-dehy-cream/80">
              <li className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0" />
                <a
                  href="mailto:dehycrops@gmail.com"
                  className="transition-colors hover:text-dehy-lime"
                >
                  dehycrops@gmail.com
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
                <span>Ghana</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="h-4 w-4 shrink-0" />
                <a
                  href="tel:+233546059061"
                  className="transition-colors hover:text-dehy-lime"
                >
                  054 605 9061
                </a>
              </li>
              <li className="flex items-center gap-2">
                <MessageCircle className="h-4 w-4 shrink-0" />
                <a
                  href="https://wa.me/233546059061"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-dehy-lime"
                >
                  WhatsApp: 054 605 9061
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold">Newsletter</h3>
            <p className="mt-2 text-sm text-dehy-cream/80">
              Get updates on new products, harvest seasons, and impact stories.
            </p>
            <form onSubmit={handleNewsletterSubmit} className="mt-3 flex gap-2">
              <Input
                type="email"
                placeholder="Your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-10 border-dehy-cream/30 bg-dehy-cream/10 text-dehy-cream placeholder:text-dehy-cream/50 focus:border-dehy-lime"
              />
              <Button
                type="submit"
                size="sm"
                className="shrink-0 bg-dehy-lime text-dehy-green hover:bg-dehy-cream"
                disabled={newsletterLoading}
              >
                <Mail className="h-4 w-4" />
              </Button>
            </form>
          </div>
        </div>

        <div className="mt-12 border-t border-dehy-cream/20 pt-8 text-center text-sm text-dehy-cream/60">
          Dehy Crops. All rights reserved. | Created by RebryCreatives
        </div>
      </div>
    </footer>
  );
}
