"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Mail, Youtube, Facebook, Linkedin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";

const footerLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/shop", label: "Shop" },
  { href: "/contact", label: "Contact" },
];

const socialLinks = [
  { href: "https://www.youtube.com/@DehyCrops", label: "YouTube", icon: Youtube },
  { href: "https://www.facebook.com/profile.php?id=61586113091202", label: "Facebook", icon: Facebook },
  { href: "https://www.linkedin.com/in/dehy-crops-599115380", label: "LinkedIn", icon: Linkedin },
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
      toast.success("Thanks for subscribing");
    } catch {
      toast.error("Something went wrong. Try again later.");
    } finally {
      setNewsletterLoading(false);
    }
  };

  return (
    <footer className="border-t border-dehy-cream/10 bg-dehy-green text-dehy-cream" data-dark-bg>
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <Link href="/" className="flex items-center gap-3">
            <Image
              src="/DEHYCrops_logo.png"
              alt="Dehy Crops"
              width={100}
              height={34}
              className="h-7 w-auto brightness-0 invert"
            />
            <span className="text-xs text-dehy-cream/70 max-w-[140px]">
              Solar dehydration for sustainable agriculture.
            </span>
          </Link>
          <nav className="flex flex-wrap items-center gap-x-5 gap-y-1 text-sm">
            {footerLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-dehy-cream/80 transition-colors hover:text-dehy-lime"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="flex flex-wrap items-center gap-4">
            <a href="mailto:dehycrops@gmail.com" className="flex items-center gap-1.5 text-xs text-dehy-cream/80 hover:text-dehy-lime">
              <Mail className="h-3.5 w-3.5 shrink-0" />
              dehycrops@gmail.com
            </a>
            {socialLinks.map(({ href, label, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded p-1.5 text-dehy-cream/70 transition-colors hover:bg-dehy-lime/20 hover:text-dehy-lime"
                aria-label={label}
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
            <form onSubmit={handleNewsletterSubmit} className="flex gap-1.5">
              <Input
                type="email"
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-8 w-32 border-dehy-cream/20 bg-dehy-cream/5 text-xs text-dehy-cream placeholder:text-dehy-cream/40 focus:border-dehy-lime"
              />
              <Button type="submit" size="sm" className="h-8 px-2.5 text-xs bg-dehy-lime text-dehy-green hover:bg-dehy-cream" disabled={newsletterLoading}>
                Join
              </Button>
            </form>
          </div>
        </div>
        <div className="mt-6 border-t border-dehy-cream/10 pt-4 text-center text-xs text-dehy-cream/50">
          © Dehy Crops. RebryCreatives
        </div>
      </div>
    </footer>
  );
}
