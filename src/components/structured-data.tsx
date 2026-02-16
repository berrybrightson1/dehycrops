const baseUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://dehycrops.com";

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Dehy Crops",
  description: "Solar-powered crop dehydration. Reducing post-harvest losses through sustainable technology. Premium dehydrated products for global markets.",
  url: baseUrl,
  logo: `${baseUrl}/DEHYCrops_logo.png`,
  contactPoint: {
    "@type": "ContactPoint",
    email: "dehycrops@gmail.com",
    telephone: "+233546059061",
    contactType: "customer service",
    areaServed: "GH",
  },
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Dehy Crops",
  url: baseUrl,
  description: "Freshness Preserved. Nutrition Delivered. Solar-powered dehydration for sustainable agriculture.",
  publisher: { "@id": `${baseUrl}/#organization` },
};

export function StructuredData() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({ ...organizationSchema, "@id": `${baseUrl}/#organization` }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
    </>
  );
}
