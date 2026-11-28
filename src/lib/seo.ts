export const PUBLIC_SITE_ORIGIN = "https://urgent-window-experts.lovable.app";
export const ORGANIZATION_ID = `${PUBLIC_SITE_ORIGIN}/#organization`;

export function absoluteSiteUrl(path: string) {
  return new URL(path, PUBLIC_SITE_ORIGIN).toString();
}

export function createBreadcrumbSchema(name: string, path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: absoluteSiteUrl("/"),
      },
      {
        "@type": "ListItem",
        position: 2,
        name,
        item: absoluteSiteUrl(path),
      },
    ],
  };
}

export function createPageSchema(
  type: "AboutPage" | "ContactPage" | "WebPage" | "Service",
  name: string,
  description: string,
  path: string,
  serviceType?: string,
) {
  const url = absoluteSiteUrl(path);

  if (type === "Service") {
    return {
      "@context": "https://schema.org",
      "@type": "Service",
      "@id": `${url}#service`,
      name,
      serviceType: serviceType ?? name,
      description,
      url,
      provider: { "@id": ORGANIZATION_ID },
      areaServed: ["Enfield", "North London"],
    };
  }

  return {
    "@context": "https://schema.org",
    "@type": type,
    name,
    description,
    url,
    isPartOf: { "@id": `${PUBLIC_SITE_ORIGIN}/#website` },
  };
}