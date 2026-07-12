import type { JsonLdValue } from "@/shared/seo/types";
import { serializeJsonLd } from "@/shared/seo/structured-data/json-ld";

type JsonLdScriptProps = {
  data: JsonLdValue | JsonLdValue[];
  id?: string;
};

export function JsonLdScript({ data, id }: JsonLdScriptProps) {
  return (
    <script
      id={id}
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }}
    />
  );
}
