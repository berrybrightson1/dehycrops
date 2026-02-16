import Link from "next/link";
import { Home, Mail, Package } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="min-h-[70vh] flex flex-col items-center justify-center px-4 py-20 bg-dehy-cream/50">
      <div className="max-w-md text-center">
        <p className="text-6xl font-display font-bold text-dehy-green/20">404</p>
        <h1 className="mt-4 font-display text-2xl font-bold text-dehy-green sm:text-3xl">
          Page not found
        </h1>
        <p className="mt-3 text-dehy-green/80">
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Button asChild className="gap-2 bg-dehy-green text-dehy-cream hover:bg-dehy-green/90">
            <Link href="/">
              <Home className="h-4 w-4" />
              Back to Home
            </Link>
          </Button>
          <Button asChild variant="outline" className="gap-2">
            <Link href="/services">
              <Package className="h-4 w-4" />
              Our Services
            </Link>
          </Button>
          <Button asChild variant="outline" className="gap-2">
            <Link href="/contact">
              <Mail className="h-4 w-4" />
              Contact Us
            </Link>
          </Button>
        </div>
        <p className="mt-8 text-sm text-dehy-green/60">
          Can&apos;t find what you need? <Link href="/contact" className="font-medium text-dehy-lime hover:underline">Get in touch</Link>.
        </p>
      </div>
    </section>
  );
}
