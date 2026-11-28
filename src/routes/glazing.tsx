import { createFileRoute } from "@tanstack/react-router";
import { ServicePage, pageHead } from "@/components/site";

export const Route = createFileRoute("/glazing")({
  staticData: { sitemap: true },
  head: () => pageHead("Double & Triple Glazing Options in Enfield | AK Glazing", "Compare glazing options for windows, doors and extensions, with choices to discuss for warmth, privacy, daylight and sound in your home.", "/glazing", { breadcrumbLabel: "Glazing", pageType: "Service", serviceType: "Residential glazing" }),
  component: GlazingPage,
});

function GlazingPage() {
  return <ServicePage slug="glazing" />;
}