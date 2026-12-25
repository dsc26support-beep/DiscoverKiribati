import { describe, expect, it } from "vitest";
import { parseByteRange } from "@/lib/byteRange";

describe("parseByteRange", () => {
  it("returns null when there is no Range header", () => {
    expect(parseByteRange(null, 1000)).toBeNull();
    expect(parseByteRange("", 1000)).toBeNull();
  });

  it("parses a normal range (inclusive)", () => {
    expect(parseByteRange("bytes=0-99", 1000)).toEqual({ start: 0, end: 99 });
    expect(parseByteRange("bytes=500-599", 1000)).toEqual({
      start: 500,
      end: 599,
    });
  });

  it("treats an open end as the rest of the file", () => {
    expect(parseByteRange("bytes=900-", 1000)).toEqual({
      start: 900,
      end: 999,
    });
    expect(parseByteRange("bytes=0-", 1000)).toEqual({ start: 0, end: 999 });
  });

  it("clamps an end past the file to the last byte", () => {
    expect(parseByteRange("bytes=900-5000", 1000)).toEqual({
      start: 900,
      end: 999,
    });
  });

  it("parses a suffix range as the last N bytes", () => {
    expect(parseByteRange("bytes=-100", 1000)).toEqual({
      start: 900,
      end: 999,
    });
    expect(parseByteRange("bytes=-5000", 1000)).toEqual({ start: 0, end: 999 });
  });

  it("rejects ranges that cannot be satisfied", () => {
    expect(parseByteRange("bytes=1000-", 1000)).toBe("invalid");
    expect(parseByteRange("bytes=2000-3000", 1000)).toBe("invalid");
    expect(parseByteRange("bytes=500-100", 1000)).toBe("invalid");
    expect(parseByteRange("bytes=-0", 1000)).toBe("invalid");
    expect(parseByteRange("bytes=0-10", 0)).toBe("invalid");
  });

  it("ignores header shapes it does not support", () => {
    expect(parseByteRange("bytes=0-10,20-30", 1000)).toBeNull();
    expect(parseByteRange("items=0-10", 1000)).toBeNull();
    expect(parseByteRange("bytes=-", 1000)).toBeNull();
    expect(parseByteRange("bytes=a-b", 1000)).toBeNull();
  });
});
