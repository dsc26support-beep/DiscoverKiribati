import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const read = (file: string) =>
  readFileSync(join(process.cwd(), "public/admin", file), "utf8");

// These two mistakes each crash the Decap editor right after login:
//  1. naming the config global window.CMS_CONFIG (Decap reads that exact name
//     and skips its own defaults -> "reading 'allowNewEntries'");
//  2. starting Decap twice (it auto-starts unless CMS_MANUAL_INIT is set).
describe("admin CMS page", () => {
  const html = read("index.html");
  const config = read("cms-config.js");

  it("does not store its config in window.CMS_CONFIG", () => {
    expect(config).not.toMatch(/window\.CMS_CONFIG\s*=/);
    expect(config).toMatch(/window\.KIRIBATI_CMS_CONFIG\s*=/);
    expect(html).not.toMatch(/window\.CMS_CONFIG/);
  });

  it("turns off Decap's automatic start before loading Decap", () => {
    const manual = html.indexOf("window.CMS_MANUAL_INIT = true");
    const decap = html.indexOf("decap-cms");
    expect(manual).toBeGreaterThan(-1);
    expect(manual).toBeLessThan(decap);
  });

  it("starts Decap once, with the renamed config", () => {
    expect(html.match(/CMS\.init\(/g)).toHaveLength(1);
    expect(html).toContain("CMS.init({ config: window.KIRIBATI_CMS_CONFIG })");
  });
});
