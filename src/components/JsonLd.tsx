import { seoActivo } from "@/config/modo";

export function JsonLd({ datos }: { datos: object }) {
  if (!seoActivo) return null;
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(datos).replace(/</g, "\\u003c") }} />;
}
