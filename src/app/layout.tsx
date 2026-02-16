import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Sora } from "next/font/google";
import { Toaster } from "sonner";
import "@/styles/globals.css";
import { LayoutClient } from "@/components/layout/layout-client";
import { StructuredData } from "@/components/structured-data";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://dehycrops.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "Dehy Crops | Freshness Preserved. Nutrition Delivered.", template: "%s | Dehy Crops" },
  description:
    "Solar-powered crop dehydration. Reducing post-harvest losses through sustainable technology. Premium dehydrated products for global markets.",
  openGraph: {
    type: "website",
    locale: "en",
    siteName: "Dehy Crops",
    title: "Dehy Crops | Freshness Preserved. Nutrition Delivered.",
    description:
      "Solar-powered crop dehydration. Reducing post-harvest losses through sustainable technology. Premium dehydrated products for global markets.",
    url: siteUrl,
    images: [{ url: "/DEHYCrops_logo.png", width: 1200, height: 630, alt: "Dehy Crops" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Dehy Crops | Freshness Preserved. Nutrition Delivered.",
    description:
      "Solar-powered crop dehydration. Reducing post-harvest losses. Premium dehydrated products for global markets.",
    images: ["/DEHYCrops_logo.png"],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${plusJakarta.variable} ${sora.variable}`}>
      <body>
        <StructuredData />
        <LayoutClient>{children}</LayoutClient>
        <Toaster
          position="bottom-right"
          toastOptions={{
            style: {
              background: "#1A4D2E",
              color: "#FAF7F0",
              border: "1px solid rgba(176, 146, 106, 0.3)",
              borderRadius: "8px",
            },
          }}
        />
      </body>
    </html>
  );
}
