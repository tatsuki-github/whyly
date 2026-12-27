import { safeJsonLdStringify } from '@/shared/seo/json-ld';

export function JsonLdScript({ data }: { readonly data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      // Safe: safeJsonLdStringify escapes <, >, &, U+2028, and U+2029 to prevent script breakout
      // biome-ignore lint/security/noDangerouslySetInnerHtml: JSON-LD is escaped via safeJsonLdStringify
      dangerouslySetInnerHTML={{ __html: safeJsonLdStringify(data) }}
    />
  );
}
