import { useState, type FormEvent, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Check, ChevronDown, Mail, Menu, MessageCircle, Phone, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { quoteRequestSchema, quoteServices, type QuoteRequestInput } from "@/lib/quote-schema";
import { servicePages, type ServiceSlug } from "@/lib/site-content";
import { submitQuoteRequest } from "@/lib/quote-email";
import { absoluteSiteUrl, createBreadcrumbSchema, createPageSchema } from "@/lib/seo";

const mapsUrl = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2477.42706786954!2d-0.0619314!3d51.615385599999996!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x48761f6c83fd127d%3A0xd4e5aae9968ca072!2sAk%20glazing!5e0!3m2!1sen!2s!4v1794658449646!5m2!1sen!2s";
const reviewsUrl = "https://www.google.com/maps?cid=15340855625937363058";

const navigation = [
  { label: "About", to: "/about" as const },
  { label: "Windows", to: "/windows" as const },
  { label: "Doors", to: "/doors" as const },
  { label: "Glazing", to: "/glazing" as const },
  { label: "Extensions", to: "/extensions" as const },
  { label: "Roof glazing", to: "/roof-glazing" as const },
];

const servicePaths: Record<ServiceSlug, `/${ServiceSlug}`> = {
  windows: "/windows",
  doors: "/doors",
  glazing: "/glazing",
  extensions: "/extensions",
  "roof-glazing": "/roof-glazing",
};

const relatedServices: Record<ServiceSlug, ServiceSlug[]> = {
  windows: ["glazing", "doors"],
  doors: ["windows", "extensions"],
  glazing: ["windows", "roof-glazing"],
  extensions: ["doors", "roof-glazing"],
  "roof-glazing": ["glazing", "extensions"],
};

export function SiteLayout({ children }: { children: ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <div className="bg-primary text-primary-foreground">
        <div className="page-shell flex min-h-12 items-center justify-center py-2">
          <a aria-label="Call AK Glazing on 07928 516083" className="flex flex-wrap items-baseline justify-center gap-x-3" href="tel:+447928516083">
            <span className="text-xs font-semibold uppercase tracking-[0.16em] text-primary-foreground/75">Call AK Glazing</span>
            <span className="text-lg font-bold tracking-[0.08em] sm:text-2xl">07928 516083</span>
          </a>
        </div>
      </div>
      <header className="sticky top-0 z-40 border-b border-border bg-background">
        <div className="page-shell flex min-h-[5.25rem] items-center justify-between gap-5">
          <Link aria-label="AK Glazing home" className="flex shrink-0 items-center" onClick={() => setMenuOpen(false)} to="/">
            <img alt="AK Glazing — Enfield & North London" className="h-14 w-[84px] object-contain" height="1024" src="/web-logo.png" width="1536" />
          </Link>
          <nav aria-label="Main navigation" className="hidden items-center gap-5 py-3 text-sm font-medium lg:flex">
            {navigation.map((item) => (
              <Link key={item.to} className="text-foreground/80 transition-colors hover:text-primary" to={item.to}>
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <Button asChild className="hidden shrink-0 lg:inline-flex" size="default">
              <Link to="/contact-us">Contact us</Link>
            </Button>
            <button
              aria-controls="mobile-navigation"
              aria-expanded={menuOpen}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              className="grid size-11 place-items-center rounded-md text-foreground transition-colors hover:bg-secondary lg:hidden"
              onClick={() => setMenuOpen((open) => !open)}
              type="button"
            >
              {menuOpen ? <X aria-hidden="true" className="size-5" /> : <Menu aria-hidden="true" className="size-5" />}
            </button>
          </div>
        </div>
        {menuOpen && (
          <div className="fixed inset-0 z-[60] lg:hidden">
            <button
              aria-label="Close navigation menu"
              className="animate-in fade-in absolute inset-0 cursor-pointer bg-black/45 duration-200"
              onClick={() => setMenuOpen(false)}
              type="button"
            />
            <nav
              aria-label="Mobile navigation"
              aria-modal="true"
              className="animate-in slide-in-from-right absolute inset-y-0 right-0 flex w-[min(22rem,88vw)] flex-col bg-background p-6 shadow-2xl duration-300"
              id="mobile-navigation"
              role="dialog"
            >
              <div className="flex items-center justify-between border-b border-border pb-5">
                <Link aria-label="AK Glazing home" className="flex items-center" onClick={() => setMenuOpen(false)} to="/">
                  <img alt="AK Glazing — Enfield & North London" className="h-12 w-[72px] object-contain" height="1024" src="/web-logo.png" width="1536" />
                </Link>
                <button
                  aria-label="Close navigation menu"
                  className="grid size-10 cursor-pointer place-items-center rounded-full hover:bg-secondary"
                  onClick={() => setMenuOpen(false)}
                  type="button"
                >
                  <X aria-hidden="true" className="size-5" />
                </button>
              </div>
              <div className="grid gap-1 py-5">
                {navigation.map((item) => (
                  <Link
                    key={item.to}
                    className="rounded-md px-3 py-3 text-base font-medium text-foreground/80 transition-colors hover:bg-secondary hover:text-primary"
                    onClick={() => setMenuOpen(false)}
                    to={item.to}
                  >
                    {item.label}
                  </Link>
                ))}
                <Button asChild className="mt-3" size="default">
                  <Link onClick={() => setMenuOpen(false)} to="/contact-us">Contact us</Link>
                </Button>
              </div>
            </nav>
          </div>
        )}
      </header>
      <main>{children}</main>
      <section className="page-shell py-10 sm:py-12" aria-labelledby="business-map-heading">
        <h2 className="font-heading text-base font-bold" id="business-map-heading">Find AK Glazing</h2>
        <iframe
          allowFullScreen
          className="mt-4 h-[280px] w-full border-0 sm:h-[360px]"
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin"
          src={mapsUrl}
          title="AK Glazing on Google Maps"
        />
      </section>
      <footer className="bg-foreground text-background">
        <div className="page-shell grid gap-12 py-14 sm:py-16 md:grid-cols-2 lg:grid-cols-[1.35fr_0.8fr_0.8fr_1fr] lg:gap-10">
          <div className="max-w-sm">
            <Link aria-label="AK Glazing home" className="inline-flex items-center" to="/">
              <img alt="AK Glazing — Enfield & North London" className="h-16 w-24 object-contain" height="1024" src="/web-logo.png" width="1536" />
            </Link>
            <p className="mt-4 text-sm leading-6 text-background/75">Windows, doors and glazing, considered for your home and the way you live.</p>
            <p className="mt-3 text-sm text-background/75">Serving Enfield and North London.</p>
            <SocialLinks className="mt-6" />
          </div>
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-background/50">Services</h2>
            <ul className="mt-5 grid gap-3 text-sm text-background/75">
              {navigation.filter((item) => item.to !== "/about").map((item) => <li key={item.to}><Link className="transition-colors hover:text-background" to={item.to}>{item.label}</Link></li>)}
            </ul>
          </div>
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-background/50">Company</h2>
            <ul className="mt-5 grid gap-3 text-sm text-background/75">
              <li><Link className="transition-colors hover:text-background" to="/about">About us</Link></li>
              <li><Link className="transition-colors hover:text-background" to="/privacy-policy">Privacy policy</Link></li>
              <li><Link className="transition-colors hover:text-background" to="/contact-us">Contact us</Link></li>
            </ul>
          </div>
          <div>
            <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-background/50">Start a conversation</h2>
            <p className="mt-5 text-sm leading-6 text-background/75">Tell us what you have in mind and where the property is. We’ll take it from there.</p>
            <Button asChild className="mt-5" variant="secondary">
              <Link to="/contact-us">Contact us <ArrowRight aria-hidden="true" /></Link>
            </Button>
          </div>
        </div>
        <div className="border-t border-background/15">
          <div className="page-shell flex flex-col items-center gap-3 pb-[6.5rem] pt-5 text-center text-xs text-background/55 md:flex-row md:justify-between md:gap-4 md:pb-4 md:text-left">
            <p>© {new Date().getFullYear()} AK Glazing <span aria-hidden="true">·</span> Homes across Enfield &amp; North London</p>
            <a
              className="inline-flex items-center gap-2 text-xs text-background/65 transition-colors hover:text-background"
              href="https://www.metrovalleydigital.com"
              rel="noreferrer"
              target="_blank"
            >
              <span>Powered by</span>
              <img alt="" className="h-6 w-5 object-contain" height="774" src="/developer_site_logo.png" width="639" />
              <span>Metro Valley Digital</span>
            </a>
          </div>
        </div>
      </footer>
      <a
        aria-label="Read more AK Glazing reviews on Google Maps"
        className="fixed bottom-4 left-4 z-50 inline-flex max-w-[calc(100vw-5.5rem)] cursor-pointer items-center gap-2.5 rounded-xl bg-white px-4 py-3 text-sm font-medium text-neutral-900 shadow-lg ring-1 ring-black/5 transition-transform hover:-translate-y-0.5"
        href={reviewsUrl}
        rel="noreferrer"
        target="_blank"
      >
        <span>100+ reviews on</span>
        <span aria-label="Google" className="inline-flex font-heading text-lg font-bold tracking-[-0.06em]">
          <span className="text-[#4285F4]">G</span><span className="text-[#EA4335]">o</span><span className="text-[#FBBC05]">o</span><span className="text-[#4285F4]">g</span><span className="text-[#34A853]">l</span><span className="text-[#EA4335]">e</span>
        </span>
      </a>
      <FloatingContactActions />
    </div>
  );
}

const socialProfiles = [
  { label: "Facebook", href: "https://www.facebook.com/your-page" },
  { label: "Instagram", href: "https://www.instagram.com/your-profile/" },
  { label: "X (Twitter)", href: "https://x.com/your-profile" },
  { label: "TikTok", href: "https://www.tiktok.com/@your-profile" },
];

function SocialLinks({ className = "" }: { className?: string }) {
  return (
    <nav aria-label="AK Glazing social media" className={`flex items-center gap-3 ${className}`}>
      {socialProfiles.map(({ href, label }) => (
        <a
          aria-label={`AK Glazing on ${label}`}
          className="grid size-9 place-items-center rounded-full border border-background/20 text-background/75 transition-colors hover:border-background/50 hover:text-background"
          href={href}
          key={label}
          rel="noreferrer"
          target="_blank"
        >
          <SocialIcon label={label} />
        </a>
      ))}
    </nav>
  );
}

function SocialIcon({ label }: { label: string }) {
  if (label === "Facebook") {
    return <svg aria-hidden="true" className="size-4 fill-current" viewBox="0 0 24 24"><path d="M13.6 20v-7.3h2.5l.4-2.9h-2.9V8c0-.8.2-1.4 1.5-1.4h1.5V4.1c-.3 0-1.2-.1-2.3-.1-2.3 0-3.8 1.4-3.8 3.9v1.9H8v2.9h2.5V20h3.1z" /></svg>;
  }
  if (label === "Instagram") {
    return <svg aria-hidden="true" className="size-4 fill-none stroke-current" strokeWidth="1.8" viewBox="0 0 24 24"><rect height="16" rx="4" width="16" x="4" y="4" /><circle cx="12" cy="12" r="3.5" /><circle className="fill-current stroke-none" cx="17.5" cy="6.8" r="1" /></svg>;
  }
  if (label === "X (Twitter)") {
    return <svg aria-hidden="true" className="size-4 fill-current" viewBox="0 0 24 24"><path d="M18.9 3H22l-6.8 7.8L23.2 21h-6.3l-4.9-6.4L6.4 21H3.2l7.3-8.4L2.8 3h6.5l4.4 5.9L18.9 3zm-1.1 16h1.7L8.3 4.9H6.5L17.8 19z" /></svg>;
  }
  return <svg aria-hidden="true" className="size-4 fill-current" viewBox="0 0 24 24"><path d="M19.6 7.1a5.4 5.4 0 0 1-3.4-1.2v8.3a5.7 5.7 0 1 1-5.7-5.7c.4 0 .8 0 1.2.1v3.2a2.5 2.5 0 1 0 1.3 2.2V2.7h3.2c.2 2.2 1.7 3.9 4.1 4.2v.2z" /></svg>;
}

function FloatingContactActions() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col items-center gap-3">
      {open && (
        <>
          <a
            aria-label="Chat with AK Glazing on WhatsApp"
            className="grid size-14 cursor-pointer place-items-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-105"
            href="https://wa.me/447928516083"
            rel="noreferrer"
            target="_blank"
            title="WhatsApp"
          >
            <MessageCircle aria-hidden="true" className="size-6" />
          </a>
          <Link
            aria-label="Send AK Glazing a message"
            className="grid size-14 cursor-pointer place-items-center rounded-full bg-rose-600 text-white shadow-lg transition-transform hover:scale-105"
            title="Email"
            to="/contact-us"
          >
            <Mail aria-hidden="true" className="size-6" />
          </Link>
          <a
            aria-label="Call AK Glazing"
            className="grid size-14 cursor-pointer place-items-center rounded-full bg-emerald-500 text-white shadow-lg transition-transform hover:scale-105"
            href="tel:+447928516083"
            title="Call"
          >
            <Phone aria-hidden="true" className="size-6" />
          </a>
        </>
      )}
      <button
        aria-expanded={open}
        aria-label={open ? "Close contact options" : "Open contact options"}
        className="grid size-14 cursor-pointer place-items-center rounded-full bg-black text-white shadow-lg transition-transform hover:scale-105"
        onClick={() => setOpen((current) => !current)}
        type="button"
      >
        {open ? <X aria-hidden="true" className="size-7" /> : <MessageCircle aria-hidden="true" className="size-7" />}
      </button>
    </div>
  );
}

type PageHeadOptions = {
  breadcrumbLabel?: string;
  pageType?: "AboutPage" | "ContactPage" | "WebPage" | "Service";
  serviceType?: string;
};

export function pageHead(title: string, description: string, path: string, options: PageHeadOptions = {}) {
  const url = absoluteSiteUrl(path);
  const scripts = [];

  if (options.breadcrumbLabel) {
    scripts.push({
      type: "application/ld+json",
      children: JSON.stringify(createBreadcrumbSchema(options.breadcrumbLabel, path)),
    });
  }

  if (options.pageType) {
    scripts.push({
      type: "application/ld+json",
      children: JSON.stringify(createPageSchema(options.pageType, title, description, path, options.serviceType)),
    });
  }

  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: url },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
    ],
    links: [{ rel: "canonical", href: url }],
    scripts,
  };
}

function BreadcrumbTrail({ current }: { current: string }) {
  return (
    <Breadcrumb className="mb-5 text-xs">
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink asChild><Link to="/">Home</Link></BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbSeparator />
        <BreadcrumbItem><BreadcrumbPage>{current}</BreadcrumbPage></BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  );
}

export function PageIntro({ eyebrow, title, description, breadcrumbLabel }: { eyebrow: string; title: string; description: string; breadcrumbLabel: string }) {
  return (
    <section className="motion-enter border-b border-border bg-secondary/50">
      <div className="page-shell py-12 sm:py-16 lg:py-20">
        <BreadcrumbTrail current={breadcrumbLabel} />
        <p className="text-sm font-semibold uppercase tracking-[0.08em] text-primary">{eyebrow}</p>
        <h1 className="mt-4 max-w-4xl font-heading text-4xl font-bold leading-[1.08] sm:text-5xl">{title}</h1>
        <p className="mt-5 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">{description}</p>
      </div>
    </section>
  );
}

export function ServicePage({ slug }: { slug: ServiceSlug }) {
  const service = servicePages[slug];
  return (
    <SiteLayout>
      <div className="page-shell pt-5"><BreadcrumbTrail current={service.title} /></div>
      <section className="motion-enter page-shell grid gap-10 py-12 sm:py-16 lg:grid-cols-[0.92fr_1.08fr] lg:items-center lg:gap-14 lg:py-20">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.08em] text-primary">{service.eyebrow}</p>
          <h1 className="mt-4 font-heading text-4xl font-bold leading-[1.08] sm:text-5xl">{service.heading}</h1>
          <p className="mt-6 text-base leading-7 text-muted-foreground sm:text-lg">{service.intro}</p>
          <p className="mt-4 text-sm leading-6 text-muted-foreground">Serving Enfield and North London.</p>
          <Button asChild className="mt-7 h-auto min-h-11 max-w-full whitespace-normal px-4 py-2 text-left" size="lg"><Link to="/contact-us">Contact us about {service.title.toLowerCase()} <ArrowRight aria-hidden="true" /></Link></Button>
        </div>
        <img alt={service.imageAlt} className="site-card motion-enter aspect-[5/4] w-full rounded-2xl object-cover" height={service.imageHeight} src={service.image} width={service.imageWidth} />
      </section>
      <section className="bg-secondary/60">
        <div className="page-shell grid gap-10 py-12 sm:py-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 lg:py-20">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.08em] text-primary">A considered choice</p>
            <h2 className="mt-3 font-heading text-3xl font-bold">Made around your home.</h2>
          </div>
          <div>
            <p className="text-base leading-7 text-muted-foreground">{service.detail}</p>
            <ul className="motion-stagger mt-7 grid gap-4 sm:grid-cols-2">
              {service.features.map((feature) => (
                <li className="site-card flex items-start gap-3 p-5 text-sm leading-6" key={feature}>
                  <Check aria-hidden="true" className="mt-1 size-4 shrink-0 text-primary" />{feature}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <section className="page-shell py-9" aria-labelledby="related-services-heading">
        <h2 className="font-heading text-xl font-bold" id="related-services-heading">Explore related services</h2>
        <ul className="motion-stagger mt-4 grid gap-3 sm:grid-cols-2">
          {relatedServices[slug].map((relatedSlug) => (
            <li className="site-card overflow-hidden" key={relatedSlug}>
              <Link className="flex items-center justify-between gap-4 p-4 font-medium transition-colors hover:text-primary" to={servicePaths[relatedSlug]}>
                {servicePages[relatedSlug].title}<ArrowRight aria-hidden="true" className="size-4 shrink-0" />
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <section className="page-shell py-12 sm:py-16 lg:py-20">
        <h2 className="font-heading text-3xl font-bold">A few things you might be wondering</h2>
        <div className="motion-stagger mt-7 grid gap-3">
          {service.faqs.map((faq) => (
            <details className="site-card group p-5" key={faq.question}>
              <summary className="flex cursor-pointer list-none items-center justify-between gap-5 font-heading text-lg font-semibold marker:hidden">
                {faq.question}<ChevronDown aria-hidden="true" className="size-5 shrink-0 text-primary transition-transform group-open:rotate-180" />
              </summary>
              <p className="max-w-3xl pt-3 text-sm leading-7 text-muted-foreground">{faq.answer}</p>
            </details>
          ))}
        </div>
      </section>
      <QuoteBand />
    </SiteLayout>
  );
}

export function QuoteBand() {
  return (
    <section className="motion-enter bg-primary text-primary-foreground">
      <div className="page-shell flex flex-col gap-6 py-10 sm:flex-row sm:items-center sm:justify-between sm:py-12">
        <div>
          <h2 className="font-heading text-2xl font-bold">Have a project in mind?</h2>
          <p className="mt-2 text-sm text-primary-foreground/80">Tell us a little about it. We’ll help you find a sensible next step.</p>
        </div>
        <Button asChild className="shrink-0" variant="secondary"><Link to="/contact-us">Contact us <ArrowRight aria-hidden="true" /></Link></Button>
      </div>
    </section>
  );
}

type FormValues = Omit<QuoteRequestInput, "service"> & { service: QuoteRequestInput["service"] | "" };
type FormErrors = Partial<Record<keyof FormValues | "privacy", string>>;

export function QuoteForm() {
  const [values, setValues] = useState<FormValues>({ name: "", email: "", phone: "", postcode: "", service: "", message: "" });
  const [errors, setErrors] = useState<FormErrors>({});
  const [privacyAccepted, setPrivacyAccepted] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const update = (field: keyof FormValues, value: string) => setValues((current) => ({ ...current, [field]: value }));

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const parsed = quoteRequestSchema.safeParse(values);
    const nextErrors: FormErrors = {};
    if (!parsed.success) {
      for (const issue of parsed.error.issues) {
        const field = issue.path[0];
        if (typeof field === "string" && field in values) {
          nextErrors[field as keyof FormValues] ??= issue.message;
        }
      }
    }
    if (!privacyAccepted) nextErrors.privacy = "Please confirm before sending your request.";
    setErrors(nextErrors);
    if (!parsed.success || !privacyAccepted) return;

    setStatus("sending");
    try {
      await submitQuoteRequest(parsed.data);
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="site-card motion-enter p-6 sm:p-8" role="status">
        <Check aria-hidden="true" className="size-7 text-primary" />
        <h2 className="mt-4 font-heading text-2xl font-bold">Thanks — we’ve received your request.</h2>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">Your details have been sent to AK Glazing. We appreciate you getting in touch.</p>
      </div>
    );
  }

  return (
    <form className="site-card motion-enter grid gap-5 p-5 sm:p-8" noValidate onSubmit={handleSubmit}>
      <div className="grid gap-5 sm:grid-cols-2">
        <FormField error={errors.name} id="quote-name" label="Your name">
          <Input autoComplete="name" id="quote-name" maxLength={100} onChange={(event) => update("name", event.target.value)} required value={values.name} />
        </FormField>
        <FormField error={errors.email} id="quote-email" label="Email address">
          <Input autoComplete="email" id="quote-email" maxLength={255} onChange={(event) => update("email", event.target.value)} required type="email" value={values.email} />
        </FormField>
        <FormField error={errors.phone} id="quote-phone" label="Phone number (optional)">
          <Input autoComplete="tel" id="quote-phone" maxLength={40} onChange={(event) => update("phone", event.target.value)} type="tel" value={values.phone} />
        </FormField>
        <FormField error={errors.postcode} id="quote-postcode" label="Property postcode">
          <Input autoComplete="postal-code" id="quote-postcode" maxLength={16} onChange={(event) => update("postcode", event.target.value)} required value={values.postcode} />
        </FormField>
      </div>
      <FormField error={errors.service} id="quote-service" label="What can we help with?">
        <Select onValueChange={(value) => {
          if (quoteServices.some((service) => service === value)) update("service", value);
        }} value={values.service}>
          <SelectTrigger aria-describedby={errors.service ? "quote-service-error" : undefined} aria-invalid={Boolean(errors.service)} id="quote-service">
            <SelectValue placeholder="Choose a service" />
          </SelectTrigger>
          <SelectContent>
            {quoteServices.map((service) => <SelectItem key={service} value={service}>{service}</SelectItem>)}
          </SelectContent>
        </Select>
      </FormField>
      <FormField error={errors.message} id="quote-message" label="A little about your project (optional)">
        <Textarea id="quote-message" maxLength={2000} onChange={(event) => update("message", event.target.value)} rows={5} value={values.message} />
      </FormField>
      <div>
        <div className="flex items-start gap-3">
          <Checkbox checked={privacyAccepted} id="quote-privacy" onCheckedChange={(checked) => setPrivacyAccepted(checked === true)} />
          <Label className="leading-5 text-muted-foreground" htmlFor="quote-privacy">I agree that AK Glazing can use these details to respond to my enquiry. Read the <Link className="font-medium text-primary underline underline-offset-4" to="/privacy-policy">privacy notice</Link>.</Label>
        </div>
        {errors.privacy && <p className="mt-2 text-sm text-destructive" role="alert">{errors.privacy}</p>}
      </div>
      {status === "error" && <p className="text-sm text-destructive" role="alert">We couldn’t send your request just now. Please try again in a moment.</p>}
      <div>
        <Button disabled={status === "sending"} size="lg" type="submit">{status === "sending" ? "Sending…" : "Send your enquiry"} <ArrowRight aria-hidden="true" /></Button>
      </div>
    </form>
  );
}

function FormField({ children, error, id, label }: { children: ReactNode; error?: string | undefined; id: string; label: string }) {
  return (
    <div className="grid gap-2">
      <Label htmlFor={id}>{label}</Label>
      {children}
      {error && <p className="text-sm text-destructive" id={`${id}-error`} role="alert">{error}</p>}
    </div>
  );
}
