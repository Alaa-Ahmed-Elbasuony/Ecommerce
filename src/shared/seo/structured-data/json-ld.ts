import type { JsonLdValue } from "@/shared/seo/types";

/**
 * Serialize JSON-LD for embedding in a script tag.
 * Escapes `<` to prevent `</script>` breakout (XSS) when CMS/user
 * content appears in structured data strings.
 */
export function serializeJsonLd(data: JsonLdValue | JsonLdValue[]): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
