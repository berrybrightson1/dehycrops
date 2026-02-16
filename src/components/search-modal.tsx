"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Dialog,
  DialogContent,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Search, Package, FileText, Users, ArrowRight } from "lucide-react";
import productsData from "@/data/products.json";
import servicesData from "@/data/services.json";
import blogData from "@/data/blog.json";

const staticLinks = [
  { href: "/about", label: "About Us" },
  { href: "/team", label: "Team" },
  { href: "/services", label: "Services" },
  { href: "/gallery", label: "Gallery" },
  { href: "/blog", label: "News" },
  { href: "/contact", label: "Contact" },
];

function buildSearchItems() {
  const items: { href: string; label: string; subtitle?: string; type: string }[] = [];
  productsData.products.forEach((p) => {
    items.push({ href: `/services/products/${(p as { slug?: string }).slug ?? p.id}`, label: p.name, subtitle: p.description, type: "product" });
  });
  servicesData.services.forEach((s) => {
    items.push({ href: "/services", label: s.title, subtitle: s.description, type: "service" });
  });
  blogData.posts.forEach((p) => {
    items.push({ href: `/blog/${p.slug}`, label: p.title, subtitle: p.excerpt, type: "post" });
  });
  staticLinks.forEach((l) => {
    items.push({ href: l.href, label: l.label, type: "page" });
  });
  return items;
}

const searchItems = buildSearchItems();

function fuzzyMatch(text: string, query: string): boolean {
  const t = text.toLowerCase();
  const q = query.toLowerCase().trim();
  if (!q) return true;
  return t.includes(q) || q.split(/\s+/).every((w) => t.includes(w));
}

interface SearchModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function SearchModal({ open, onOpenChange }: SearchModalProps) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<typeof searchItems>([]);
  const router = useRouter();

  const runSearch = useCallback(() => {
    if (!query.trim()) {
      setResults(searchItems.slice(0, 8));
      return;
    }
    const filtered = searchItems.filter(
      (item) =>
        fuzzyMatch(item.label, query) ||
        (item.subtitle && fuzzyMatch(item.subtitle, query))
    );
    setResults(filtered.slice(0, 10));
  }, [query]);

  useEffect(() => {
    runSearch();
  }, [query, runSearch]);

  useEffect(() => {
    if (open) setQuery("");
  }, [open]);

  const handleSelect = (href: string) => {
    onOpenChange(false);
    router.push(href);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-xl p-0 gap-0 overflow-hidden">
        <DialogTitle className="sr-only">Search site</DialogTitle>
        <div className="flex items-center gap-2 border-b border-dehy-brown/20 px-4 py-3">
          <Search className="h-5 w-5 text-dehy-green/60" />
          <Input
            type="search"
            placeholder="Search products, services, news..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="border-0 shadow-none focus-visible:ring-0"
            autoFocus
          />
        </div>
        <div className="max-h-[60vh] overflow-y-auto">
          {results.length === 0 ? (
            <p className="px-4 py-8 text-sm text-dehy-green/60">No results.</p>
          ) : (
            <ul className="py-2">
              {results.map((item) => (
                <li key={`${item.href}-${item.label}`}>
                  <button
                    type="button"
                    onClick={() => handleSelect(item.href)}
                    className="flex w-full items-center gap-3 px-4 py-3 text-left transition-colors hover:bg-dehy-cream/50"
                  >
                    {item.type === "product" && <Package className="h-4 w-4 text-dehy-lime" />}
                    {item.type === "service" && <ArrowRight className="h-4 w-4 text-dehy-lime" />}
                    {item.type === "post" && <FileText className="h-4 w-4 text-dehy-lime" />}
                    {item.type === "page" && <Users className="h-4 w-4 text-dehy-lime" />}
                    <div className="min-w-0 flex-1">
                      <p className="font-medium text-dehy-green truncate">{item.label}</p>
                      {item.subtitle && (
                        <p className="text-xs text-dehy-green/60 truncate">{item.subtitle}</p>
                      )}
                    </div>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
