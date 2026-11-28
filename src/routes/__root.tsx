import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { absoluteSiteUrl, ORGANIZATION_ID, PUBLIC_SITE_ORIGIN } from "@/lib/seo";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  staticData: { sitemap: false },
  head: () => ({
    // Keep site-wide defaults here; each content route owns its title, description and canonical URL.
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "AK Glazing | Windows, Doors & Home Improvements" },
      { name: "description", content: "Thoughtfully chosen windows, doors and glazing for homes across Enfield and North London. Explore the range or request a quote from AK Glazing." },
      { name: "author", content: "AK Glazing" },
      { property: "og:site_name", content: "AK Glazing" },
      { property: "og:title", content: "AK Glazing | Windows, Doors & Home Improvements" },
      { property: "og:description", content: "Windows, doors and glazing for homes across Enfield and North London." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@400;500;600;700;800&display=swap" },
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "icon", href: "/fav-icon.png", type: "image/png" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          "@id": ORGANIZATION_ID,
          name: "AK Glazing",
          url: PUBLIC_SITE_ORIGIN,
          logo: absoluteSiteUrl("/web-logo.png"),
          areaServed: ["Enfield", "North London"],
        }),
      },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "WebSite",
          "@id": `${PUBLIC_SITE_ORIGIN}/#website`,
          name: "AK Glazing",
          url: PUBLIC_SITE_ORIGIN,
          publisher: { "@id": ORGANIZATION_ID },
        }),
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <Outlet />
      <BrandLoader />
    </QueryClientProvider>
  );
}

function BrandLoader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const startedAt = performance.now();
    let hideTimer: number | undefined;
    const hideWhenReady = () => {
      hideTimer = window.setTimeout(() => setVisible(false), Math.max(0, 700 - (performance.now() - startedAt)));
    };
    const maxTimer = window.setTimeout(() => setVisible(false), 2500);

    if (document.readyState === "complete") hideWhenReady();
    else window.addEventListener("load", hideWhenReady, { once: true });

    return () => {
      window.clearTimeout(maxTimer);
      if (hideTimer !== undefined) window.clearTimeout(hideTimer);
      window.removeEventListener("load", hideWhenReady);
    };
  }, []);

  if (!visible) return null;

  return (
    <div aria-label="Loading AK Glazing" className="brand-loader" role="status">
      <div className="brand-loader__emblem">
        <svg aria-hidden="true" className="brand-loader__ring" viewBox="0 0 240 240">
          <circle className="brand-loader__track" cx="120" cy="120" r="108" />
          <circle className="brand-loader__progress" cx="120" cy="120" r="108" />
        </svg>
        <div className="brand-loader__logo">
          <img alt="AK Glazing" height="1024" src="/web-logo.png" width="1536" />
        </div>
      </div>
    </div>
  );
}
