import { createFileRoute } from "@tanstack/react-router";
import { ServicePage, pageHead } from "@/components/site";

export const Route = createFileRoute("/doors")({
  staticData: { sitemap: true },
  head: () => pageHead("Front & Garden Doors for Enfield Homes | AK Glazing", "Find an entrance or garden door to suit your home, with choices in style, glazing and hardware for Enfield and North London properties.", "/doors", { breadcrumbLabel: "Doors", pageType: "Service", serviceType: "Front, patio and garden doors" }),
  component: DoorsPage,
});

function DoorsPage() {
  return <ServicePage slug="doors" />;
}