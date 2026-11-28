import { createFileRoute } from "@tanstack/react-router";
import { ServicePage, pageHead } from "@/components/site";

export const Route = createFileRoute("/extensions")({
  staticData: { sitemap: true },
  head: () => pageHead("Glazed Extensions & Conservatories in Enfield | AK Glazing", "Explore conservatories, orangeries and glazed extensions shaped around your home, garden and the way you want to live in Enfield and North London.", "/extensions", { breadcrumbLabel: "Extensions & conservatories", pageType: "Service", serviceType: "Glazed extensions and conservatories" }),
  component: ExtensionsPage,
});

function ExtensionsPage() {
  return <ServicePage slug="extensions" />;
}