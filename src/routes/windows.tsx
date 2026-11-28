import { createFileRoute } from "@tanstack/react-router";
import { ServicePage, pageHead } from "@/components/site";

export const Route = createFileRoute("/windows")({
  staticData: { sitemap: true },
  head: () => pageHead("Replacement Windows & Styles in Enfield | AK Glazing", "Explore made-to-measure window styles for Enfield and North London homes, from casement and sash designs to frame and glazing options.", "/windows", { breadcrumbLabel: "Windows", pageType: "Service", serviceType: "Replacement windows" }),
  component: WindowsPage,
});

function WindowsPage() {
  return <ServicePage slug="windows" />;
}