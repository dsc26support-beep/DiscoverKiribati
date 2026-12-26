import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

// Guards the brand colours against the WCAG AA text contrast minimum (4.5:1).
// The tokens are read from the stylesheet so a palette change is checked too.

const css = readFileSync(join(__dirname, "..", "app", "globals.css"), "utf8");

function token(name: string): string {
  const match = css.match(new RegExp(`--color-${name}:\\s*(#[0-9a-fA-F]{6})`));
  const value = match?.[1];
  if (!value) throw new Error(`Colour token --color-${name} not found`);
  return value.toLowerCase();
}

const channel = (hex: string, i: number) =>
  parseInt(hex.slice(i, i + 2), 16) / 255;

function luminance(hex: string): number {
  const lin = (v: number) =>
    v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  return (
    0.2126 * lin(channel(hex, 1)) +
    0.7152 * lin(channel(hex, 3)) +
    0.0722 * lin(channel(hex, 5))
  );
}

function ratio(a: string, b: string): number {
  const la = luminance(a);
  const lb = luminance(b);
  return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
}

/** Colour of `fg` laid over `bg` at the given opacity (like bg-lagoon/15). */
function over(fg: string, bg: string, alpha: number): string {
  const mixed = [1, 3, 5].map((i) =>
    Math.round(
      parseInt(fg.slice(i, i + 2), 16) * alpha +
        parseInt(bg.slice(i, i + 2), 16) * (1 - alpha),
    )
      .toString(16)
      .padStart(2, "0"),
  );
  return `#${mixed.join("")}`;
}

const AA = 4.5;
const surfaces = {
  white: token("warm-white"),
  sand: token("sand"),
};

describe("brand colours meet 4.5:1 for text", () => {
  for (const [surfaceName, surface] of Object.entries(surfaces)) {
    it(`teal text on ${surfaceName}`, () => {
      expect(ratio(token("lagoon"), surface)).toBeGreaterThanOrEqual(AA);
    });

    it(`deep coral text on ${surfaceName}`, () => {
      expect(ratio(token("coral-deep"), surface)).toBeGreaterThanOrEqual(AA);
    });

    it(`teal label on its tint over ${surfaceName}`, () => {
      const tint = over(token("lagoon"), surface, 0.15);
      expect(ratio(token("lagoon"), tint)).toBeGreaterThanOrEqual(AA);
    });

    it(`deep coral label on its tint over ${surfaceName}`, () => {
      const tint = over(token("coral"), surface, 0.15);
      expect(ratio(token("coral-deep"), tint)).toBeGreaterThanOrEqual(AA);
    });

    it(`charcoal label on the grey tint over ${surfaceName}`, () => {
      const tint = over(token("grey"), surface, 0.15);
      expect(ratio(token("charcoal"), tint)).toBeGreaterThanOrEqual(AA);
    });
  }

  it("ocean text on the coral button", () => {
    expect(ratio(token("ocean"), token("coral"))).toBeGreaterThanOrEqual(AA);
  });

  it("white text on the teal hover state", () => {
    expect(ratio(token("warm-white"), token("lagoon"))).toBeGreaterThanOrEqual(
      AA,
    );
  });
});
