import { createFileRoute } from "@tanstack/react-router";
import { ServicePage, pageHead } from "@/components/site";

export const Route = createFileRoute("/roof-glazing")({
  staticData: { sitemap: true },
  head: () => pageHead("Roof Windows & Roof Glazing in Enfield | AK Glazing", "Bring more daylight into Enfield and North London homes with roof windows, skylights and lantern options for kitchens and extensions.", "/roof-glazing", { breadcrumbLabel: "Roof glazing", pageType: "Service", serviceType: "Roof windows, skylights and roof lanterns" }),
  component: RoofGlazingPage,
});

function RoofGlazingPage() {
  return <ServicePage slug="roof-glazing" />;
}