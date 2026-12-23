import { serializeJsonLd } from "@/lib/jsonld";

/** Renders schema.org structured data. Renders nothing when given null. */
export default function JsonLd({
  data,
}: {
  data: Record<string, unknown> | Record<string, unknown>[] | null;
}) {
  if (!data) return null;
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }}
    />
  );
}
