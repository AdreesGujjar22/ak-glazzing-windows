import { afterEach, describe, expect, it, vi } from "vitest";

import { quoteRequestSchema } from "@/lib/quote-schema";
import { submitQuoteRequest } from "@/lib/quote.functions";

const validRequest = {
  name: "A. Customer",
  email: "customer@example.com",
  postcode: "EN1 1AA",
  service: "Windows" as const,
};

describe("quote request validation", () => {
  it("requires a name and postcode", () => {
    expect(quoteRequestSchema.safeParse({ ...validRequest, name: " " }).success).toBe(false);
    expect(quoteRequestSchema.safeParse({ ...validRequest, postcode: " " }).success).toBe(false);
  });

  it("accepts a name up to 100 characters and rejects longer names", () => {
    expect(quoteRequestSchema.safeParse({ ...validRequest, name: "A".repeat(100) }).success).toBe(true);
    expect(quoteRequestSchema.safeParse({ ...validRequest, name: "A".repeat(101) }).success).toBe(false);
  });

  it("requires a valid email address no longer than 255 characters", () => {
    expect(quoteRequestSchema.safeParse({ ...validRequest, email: "not-an-email" }).success).toBe(false);
    expect(quoteRequestSchema.safeParse({ ...validRequest, email: `${"a".repeat(243)}@example.com` }).success).toBe(true);
    expect(quoteRequestSchema.safeParse({ ...validRequest, email: `${"a".repeat(244)}@example.com` }).success).toBe(false);
  });

  it("accepts messages up to 2,000 characters and rejects longer messages", () => {
    expect(quoteRequestSchema.safeParse({ ...validRequest, message: "A".repeat(2000) }).success).toBe(true);
    expect(quoteRequestSchema.safeParse({ ...validRequest, message: "A".repeat(2001) }).success).toBe(false);
  });

  it("accepts only the listed quote services", () => {
    expect(quoteRequestSchema.safeParse({ ...validRequest, service: "Windows" }).success).toBe(true);
    expect(quoteRequestSchema.safeParse({ ...validRequest, service: "Not a service" }).success).toBe(false);
  });

  it("requires a service selection", () => {
    const { service: _service, ...requestWithoutService } = validRequest;
    expect(quoteRequestSchema.safeParse(requestWithoutService).success).toBe(false);
  });
});

describe("EmailJS quote submission", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
  });

  it("sends the validated enquiry to the configured template", async () => {
    vi.stubEnv("VITE_EMAILJS_SERVICE_ID", "service_test");
    vi.stubEnv("VITE_EMAILJS_TEMPLATE_ID", "template_test");
    vi.stubEnv("VITE_EMAILJS_PUBLIC_KEY", "public_test");
    const fetchMock = vi.fn().mockResolvedValue({ ok: true });
    vi.stubGlobal("fetch", fetchMock);
    const data = quoteRequestSchema.parse(validRequest);

    await submitQuoteRequest(data);

    expect(fetchMock).toHaveBeenCalledWith("https://api.emailjs.com/api/v1.0/email/send", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ service_id: "service_test", template_id: "template_test", user_id: "public_test", template_params: data }),
    });
  });

  it("reports missing configuration and failed delivery", async () => {
    vi.stubEnv("VITE_EMAILJS_SERVICE_ID", "");
    await expect(submitQuoteRequest(quoteRequestSchema.parse(validRequest))).rejects.toThrow("EmailJS is not configured.");

    vi.stubEnv("VITE_EMAILJS_SERVICE_ID", "service_test");
    vi.stubEnv("VITE_EMAILJS_TEMPLATE_ID", "template_test");
    vi.stubEnv("VITE_EMAILJS_PUBLIC_KEY", "public_test");
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: false }));
    await expect(submitQuoteRequest(quoteRequestSchema.parse(validRequest))).rejects.toThrow("Request could not be sent.");
  });
});
