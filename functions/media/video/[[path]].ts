/**
 * Serves the hero film with HTTP byte-range support.
 *
 * Cloudflare Pages returns static files whole and ignores `Range` requests.
 * iPhone Safari will not play (or scrub) a video unless the server answers
 * with `206 Partial Content`, so videos under /media/video/ go through here.
 * The files are a few megabytes, so slicing them in memory is fine.
 */
import { parseByteRange } from "../../../lib/byteRange";

export const onRequest = async ({
  request,
  next,
}: {
  request: Request;
  next: () => Promise<Response>;
}) => {
  if (request.method !== "GET" && request.method !== "HEAD") return next();

  const asset = await next();
  if (!asset.ok) return asset;

  const headers = new Headers(asset.headers);
  headers.set("Accept-Ranges", "bytes");
  headers.set("Cache-Control", "public, max-age=86400");

  const rangeHeader = request.headers.get("Range");
  if (!rangeHeader || request.method === "HEAD") {
    return new Response(request.method === "HEAD" ? null : asset.body, {
      status: 200,
      headers,
    });
  }

  const file = await asset.arrayBuffer();
  const range = parseByteRange(rangeHeader, file.byteLength);
  if (range === null) return new Response(file, { status: 200, headers });
  if (range === "invalid") {
    return new Response(null, {
      status: 416,
      headers: { "Content-Range": `bytes */${file.byteLength}` },
    });
  }

  headers.set(
    "Content-Range",
    `bytes ${range.start}-${range.end}/${file.byteLength}`,
  );
  headers.set("Content-Length", String(range.end - range.start + 1));
  return new Response(file.slice(range.start, range.end + 1), {
    status: 206,
    headers,
  });
};
