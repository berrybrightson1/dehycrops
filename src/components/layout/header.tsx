"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const aboutDropdownLinks = [
  { href: "/about", label: "About Us" },
  { href: "/team", label: "Meet Our Team" },
];

const servicesDropdownLinks = [
  { href: "/services", label: "Services" },
  { href: "/shop", label: "Shop" },
  { href: "/training", label: "Training" },
  { href: "/research-innovation", label: "Research & Innovation" },
];

const companyDropdownLinks = [
  { href: "/careers", label: "Careers" },
  { href: "/app", label: "App" },
];

const navLinks = [
  { href: "/gallery", label: "Media Gallery" },
  { href: "/blog", label: "News" },
  { href: "/contact", label: "Contact" },
];

interface HeaderProps {
  onPartnerClick: () => void;
  onSearchClick?: () => void;
}

export function Header({ onPartnerClick, onSearchClick }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [companyOpen, setCompanyOpen] = useState(false);
  const aboutRef = useRef<HTMLDivElement>(null);
  const servicesRef = useRef<HTMLDivElement>(null);
  const companyRef = useRef<HTMLDivElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      const target = e.target as Node;
      if (aboutRef.current?.contains(target) || servicesRef.current?.contains(target) || companyRef.current?.contains(target)) return;
      setAboutOpen(false);
      setServicesOpen(false);
      setCompanyOpen(false);
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const isAboutActive = pathname === "/about" || pathname === "/team";
  const isServicesActive = ["/services", "/shop", "/training", "/research-innovation"].includes(pathname);
  const isCompanyActive = pathname === "/careers" || pathname === "/app";

  return (
    <header className="sticky top-0 z-40 w-full border-b border-dehy-cream/10 bg-[#1A4D2E]" data-dark-bg>
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-3 transition-opacity hover:opacity-90"
        >
          <Image
            src="/DEHYCrops_logo.png"
            alt="Dehy Crops"
            width={140}
            height={48}
            className="h-10 w-auto brightness-0 invert sm:h-12"
            priority
          />
        </Link>

        <nav className="hidden items-center gap-1 md:flex lg:gap-2">
          <Link
            href="/"
            className={cn(
              "relative rounded-lg px-3 py-2 text-sm font-medium transition-colors lg:px-4",
              pathname === "/" ? "text-dehy-lime font-semibold" : "text-dehy-cream/90 hover:bg-dehy-cream/10 hover:text-dehy-cream"
            )}
          >
            Home
          </Link>
          <div
            className="relative"
            ref={aboutRef}
            onMouseEnter={() => setAboutOpen(true)}
            onMouseLeave={() => setAboutOpen(false)}
          >
            <button
              type="button"
              onClick={() => setAboutOpen((o) => !o)}
              className={cn(
                "flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium transition-colors lg:px-4",
                isAboutActive ? "text-dehy-lime font-semibold" : "text-dehy-cream/90 hover:bg-dehy-cream/10 hover:text-dehy-cream"
              )}
            >
              About
              <ChevronDown className={cn("h-4 w-4 transition-transform", aboutOpen && "rotate-180")} />
            </button>
            <AnimatePresence>
              {aboutOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.15 }}
                  className="absolute left-0 top-full z-50 mt-1 min-w-[180px] rounded-lg border border-dehy-cream/10 bg-dehy-green py-1 shadow-xl"
                >
                  {aboutDropdownLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setAboutOpen(false)}
                      className={cn(
                        "block px-4 py-2.5 text-sm font-medium transition-colors",
                        pathname === link.href
                          ? "bg-dehy-lime/20 text-dehy-lime"
                          : "text-dehy-cream/90 hover:bg-dehy-cream/10 hover:text-dehy-cream"
                      )}
                    >
                      {link.label}
                    </Link>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          <div
            className="relative"
            ref={servicesRef}
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <button
              type="button"
              onClick={() => setServicesOpen((o) => !o)}
              className={cn(
                "flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium transition-colors lg:px-4",
                isServicesActive ? "text-dehy-lime font-semibold" : "text-dehy-cream/90 hover:bg-dehy-cream/10 hover:text-dehy-cream"
              )}
            >
              Services
              <ChevronDown className={cn("h-4 w-4 transition-transform", servicesOpen && "rotate-180")} />
            </button>
            <AnimatePresence>
              {servicesOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.15 }}
                  className="absolute left-0 top-full z-50 mt-1 min-w-[200px] rounded-lg border border-dehy-cream/10 bg-dehy-green py-1 shadow-xl"
                >
                  {servicesDropdownLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setServicesOpen(false)}
                      className={cn(
                        "block px-4 py-2.5 text-sm font-medium transition-colors",
                        pathname === link.href
                          ? "bg-dehy-lime/20 text-dehy-lime"
                          : "text-dehy-cream/90 hover:bg-dehy-cream/10 hover:text-dehy-cream"
                      )}
                    >
                      {link.label}
                    </Link>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          <div
            className="relative"
            ref={companyRef}
            onMouseEnter={() => setCompanyOpen(true)}
            onMouseLeave={() => setCompanyOpen(false)}
          >
            <button
              type="button"
              onClick={() => setCompanyOpen((o) => !o)}
              className={cn(
                "flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium transition-colors lg:px-4",
                isCompanyActive ? "text-dehy-lime font-semibold" : "text-dehy-cream/90 hover:bg-dehy-cream/10 hover:text-dehy-cream"
              )}
            >
              Company
              <ChevronDown className={cn("h-4 w-4 transition-transform", companyOpen && "rotate-180")} />
            </button>
            <AnimatePresence>
              {companyOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.15 }}
                  className="absolute left-0 top-full z-50 mt-1 min-w-[180px] rounded-lg border border-dehy-cream/10 bg-dehy-green py-1 shadow-xl"
                >
                  {companyDropdownLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setCompanyOpen(false)}
                      className={cn(
                        "block px-4 py-2.5 text-sm font-medium transition-colors",
                        pathname === link.href
                          ? "bg-dehy-lime/20 text-dehy-lime"
                          : "text-dehy-cream/90 hover:bg-dehy-cream/10 hover:text-dehy-cream"
                      )}
                    >
                      {link.label}
                    </Link>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "relative rounded-lg px-3 py-2 text-sm font-medium transition-colors lg:px-4",
                pathname === link.href ? "text-dehy-lime font-semibold" : "text-dehy-cream/90 hover:bg-dehy-cream/10 hover:text-dehy-cream"
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          {onSearchClick && (
            <Button
              variant="ghost"
              size="icon"
              className="text-dehy-cream hover:bg-dehy-cream/10"
              onClick={onSearchClick}
              aria-label="Search"
            >
              <Search className="h-5 w-5" />
            </Button>
          )}
          <Button
            onClick={onPartnerClick}
            size="sm"
            className="bg-dehy-lime text-dehy-green hover:bg-dehy-cream"
          >
            Partner With Us
          </Button>
        </div>

        <Button
          variant="ghost"
          size="icon"
          className="md:hidden text-dehy-cream hover:bg-dehy-cream/10"
          onClick={() => setMobileOpen(true)}
          aria-label="Open menu"
        >
          <Menu className="h-6 w-6" />
        </Button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-dehy-green md:hidden"
            data-dark-bg
          >
            <div className="flex h-16 items-center justify-between px-4">
              <Image
                src="/DEHYCrops_logo.png"
                alt="Dehy Crops"
                width={120}
                height={40}
                className="h-9 w-auto brightness-0 invert"
              />
              <Button
                variant="ghost"
                size="icon"
                className="text-dehy-cream hover:bg-dehy-cream/10"
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
              >
                <X className="h-6 w-6" />
              </Button>
            </div>
            <nav className="flex flex-col gap-1 px-4 pt-8">
              <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0 }}>
                <Link
                  href="/"
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "block rounded-lg px-4 py-3 text-lg font-medium transition-colors",
                    pathname === "/" ? "bg-dehy-lime/25 text-dehy-lime font-semibold" : "text-dehy-cream/90 hover:bg-dehy-cream/10"
                  )}
                >
                  Home
                </Link>
              </motion.div>
              <div className="border-t border-dehy-cream/20 pt-2">
                <p className="px-4 py-2 text-xs font-semibold uppercase tracking-wider text-dehy-cream/60">About</p>
                {aboutDropdownLinks.map((link, i) => (
                  <motion.div key={link.href} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: (1 + i) * 0.05 }}>
                    <Link
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className={cn(
                        "block rounded-lg px-4 py-3 pl-8 text-base font-medium transition-colors",
                        pathname === link.href ? "bg-dehy-lime/25 text-dehy-lime font-semibold" : "text-dehy-cream/90 hover:bg-dehy-cream/10"
                      )}
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                ))}
              </div>
              <div className="border-t border-dehy-cream/20 pt-2">
                <p className="px-4 py-2 text-xs font-semibold uppercase tracking-wider text-dehy-cream/60">Services</p>
                {servicesDropdownLinks.map((link, i) => (
                  <motion.div key={link.href} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: (3 + i) * 0.05 }}>
                    <Link
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className={cn(
                        "block rounded-lg px-4 py-3 pl-8 text-base font-medium transition-colors",
                        pathname === link.href ? "bg-dehy-lime/25 text-dehy-lime font-semibold" : "text-dehy-cream/90 hover:bg-dehy-cream/10"
                      )}
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                ))}
              </div>
              <div className="border-t border-dehy-cream/20 pt-2">
                <p className="px-4 py-2 text-xs font-semibold uppercase tracking-wider text-dehy-cream/60">Company</p>
                {companyDropdownLinks.map((link, i) => (
                  <motion.div key={link.href} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: (7 + i) * 0.05 }}>
                    <Link
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className={cn(
                        "block rounded-lg px-4 py-3 pl-8 text-base font-medium transition-colors",
                        pathname === link.href ? "bg-dehy-lime/25 text-dehy-lime font-semibold" : "text-dehy-cream/90 hover:bg-dehy-cream/10"
                      )}
                    >
                      {link.label}
                    </Link>
                  </motion.div>
                ))}
              </div>
              {navLinks.map((link, i) => (
                <motion.div key={link.href} initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: (9 + i) * 0.05 }}>
                  <Link
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "block rounded-lg px-4 py-3 text-lg font-medium transition-colors",
                      pathname === link.href ? "bg-dehy-lime/25 text-dehy-lime font-semibold" : "text-dehy-cream/90 hover:bg-dehy-cream/10"
                    )}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              {onSearchClick && (
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: (12 + navLinks.length) * 0.05 }}
                  className="mt-4 px-4"
                >
                  <Button
                    variant="outline"
                    onClick={() => {
                      setMobileOpen(false);
                      onSearchClick();
                    }}
                    className="w-full border-dehy-cream/40 text-dehy-cream hover:bg-dehy-cream/10"
                  >
                    <Search className="h-4 w-4 mr-2" />
                    Search
                  </Button>
                </motion.div>
              )}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: (13 + navLinks.length) * 0.05 }}
                className="mt-2 px-4"
              >
                <Button
                  onClick={() => {
                    setMobileOpen(false);
                    onPartnerClick();
                  }}
                  className="w-full bg-dehy-lime text-dehy-green hover:bg-dehy-cream"
                >
                  Partner With Us
                </Button>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
