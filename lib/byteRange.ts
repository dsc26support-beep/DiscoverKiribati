/**
 * Parses an HTTP `Range` header for a file of `size` bytes.
 *
 * Browsers (iPhone Safari in particular) will only play a video if the server
 * answers byte-range requests with `206 Partial Content`. Cloudflare Pages
 * serves static files whole, so functions/media/video/[[path]].ts uses this to
 * add range support for the hero film.
 *
 * Returns:
 *  - `{ start, end }` (both inclusive) for a satisfiable single range;
 *  - `"invalid"` when the range cannot be satisfied (answer 416);
 *  - `null` when there is no usable range header (answer 200 with the file).
 */
export type ByteRange = { start: number; end: number };

export function parseByteRange(
  header: string | null,
  size: number,
): ByteRange | "invalid" | null {
  if (!header) return null;
  const match = /^bytes=(\d*)-(\d*)$/.exec(header.trim());
  // Not a single "bytes=a-b" range (for example several ranges): ignore it.
  if (!match) return null;
  const [, rawStart = "", rawEnd = ""] = match;
  if (rawStart === "" && rawEnd === "") return null;

  if (size <= 0) return "invalid";

  // "bytes=-500" means the last 500 bytes.
  if (rawStart === "") {
    const suffix = Number(rawEnd);
    if (suffix === 0) return "invalid";
    return { start: Math.max(0, size - suffix), end: size - 1 };
  }

  const start = Number(rawStart);
  const end = rawEnd === "" ? size - 1 : Math.min(Number(rawEnd), size - 1);
  if (start >= size || start > end) return "invalid";
  return { start, end };
}
