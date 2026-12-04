import { company, siteUrl } from "@/lib/site";

export function OrganizationJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: company.legalName,
    url: siteUrl,
    logo: `${siteUrl}/brand/futurepathtech-app-icon-lime.svg`,
    telephone: [company.uk.phone, company.jordan.phone],
    location: [
      {
        "@type": "Place",
        name: "Futurepathtech Ltd",
        telephone: company.uk.phone,
        address: {
          "@type": "PostalAddress",
          streetAddress: "128 City Road",
          addressLocality: "London",
          postalCode: "EC1V 2NX",
          addressCountry: "GB",
        },
      },
      {
        "@type": "Place",
        name: company.jordan.legalName,
        telephone: company.jordan.phone,
        address: {
          "@type": "PostalAddress",
          streetAddress: "Tla' Al Ali",
          addressLocality: "Amman",
          addressCountry: "JO",
        },
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
