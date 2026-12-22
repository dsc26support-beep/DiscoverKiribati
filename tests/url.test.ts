import { describe, expect, it } from "vitest";
import { safeExternalUrl } from "@/lib/url";

describe("safeExternalUrl", () => {
  it("accepts http and https URLs", () => {
    expect(safeExternalUrl("https://example.org/a")).toBe(
      "https://example.org/a",
    );
    expect(safeExternalUrl("http://example.org/")).toBe("http://example.org/");
  });

  it("rejects dangerous or malformed values", () => {
    expect(safeExternalUrl("javascript:alert(1)")).toBeNull();
    expect(safeExternalUrl("data:text/html,<script>1</script>")).toBeNull();
    expect(safeExternalUrl("not a url")).toBeNull();
  });

  it("returns null for empty input", () => {
    expect(safeExternalUrl(null)).toBeNull();
    expect(safeExternalUrl(undefined)).toBeNull();
    expect(safeExternalUrl("")).toBeNull();
  });
});
