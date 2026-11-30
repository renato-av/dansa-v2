import { useTranslations } from "next-intl";
import type { Legal } from "@/lib/contenido";
import { RichText } from "./RichText";

export function LegalPage({ titulo, subtitulo, secciones }: Legal & { titulo: string; subtitulo?: string }) {
  const t = useTranslations("legal");
  const conIndice = secciones.some((s) => s.titulo);
  const aviso = t("aviso");
  return (
    <div className="contenedor pt-32 pb-24">
      <h1 className="titulo">{titulo}</h1>
      {subtitulo && <p className="mt-3 text-lg text-crema/75">{subtitulo}</p>}
      <div aria-hidden className="mt-5 h-1 w-24 bg-rojo" />
      {aviso && <p className="mt-6 max-w-3xl rounded-lg border border-oro/40 bg-oro/10 p-4 text-sm">{aviso}</p>}
      <div className={`mt-10 grid gap-12 ${conIndice ? "lg:grid-cols-[16rem_1fr]" : ""}`}>
        {conIndice && (
          <nav aria-label={t("indice")} className="self-start lg:sticky lg:top-24 lg:max-h-[calc(100vh-7rem)] lg:overflow-y-auto">
            <p className="antetitulo mb-3">{t("indice")}</p>
            <ul className="space-y-2 text-sm text-crema/75">
              {secciones.map((s, i) => <li key={i}><a href={`#s${i + 1}`} className="hover:text-oro">{s.titulo}</a></li>)}
            </ul>
          </nav>
        )}
        <article className="max-w-3xl space-y-10 leading-relaxed text-crema/85">
          {secciones.map((s, i) => (
            <section key={i} id={`s${i + 1}`} className="scroll-mt-24 space-y-4">
              {s.titulo && <h2 className="font-titulo text-2xl text-crema">{s.titulo}</h2>}
              {s.bloques.map((b, j) =>
                Array.isArray(b) ? (
                  <ul key={j} className="list-disc space-y-2 pl-5 marker:text-rojo">{b.map((x) => <li key={x}><RichText texto={x} /></li>)}</ul>
                ) : (
                  <p key={j} className="break-words"><RichText texto={b} /></p>
                ),
              )}
            </section>
          ))}
        </article>
      </div>
    </div>
  );
}
