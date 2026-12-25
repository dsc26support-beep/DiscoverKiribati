import { describe, expect, it } from "vitest";
import { siteConfig } from "@/lib/config";

// The owner supplied one official address for the whole site. These guard
// against a placeholder (".example") address or a stale "placeholder" flag
// quietly coming back.
describe("site contact details", () => {
  const emailShape = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  it("uses the owner's official email for contact and business submissions", () => {
    expect(siteConfig.contact.email).toBe("admin@mwakete.com");
    expect(siteConfig.submissionEmail).toBe("admin@mwakete.com");
  });

  it("has well-formed, non-placeholder email addresses", () => {
    for (const email of [
      siteConfig.contact.email,
      siteConfig.submissionEmail,
    ]) {
      expect(email).toMatch(emailShape);
      expect(email).not.toMatch(/\.example$/);
    }
  });

  it("no longer flags the emails as placeholders", () => {
    expect(siteConfig.contact.emailIsPlaceholder).toBe(false);
    expect(siteConfig.submissionEmailIsPlaceholder).toBe(false);
  });
});
