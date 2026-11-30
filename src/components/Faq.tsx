"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";
import type { Preguntas } from "@/lib/contenido";
import { Pregunta } from "./Pregunta";
import { RichText } from "./RichText";

const limpiar = (s: string) => s.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();

/** <details> deja las respuestas en el HTML y funciona sin JavaScript. */
export function Faq({ grupos }: Preguntas) {
  const t = useTranslations("preguntas");
  const [busqueda, setBusqueda] = useState("");
  const q = limpiar(busqueda.trim());
  const coincide = (p: { q: string; a: string[] }) => !q || limpiar(`${p.q} ${p.a.join(" ")}`).includes(q);
  const hay = grupos.some((g) => g.preguntas.some(coincide));

  return (
    <div className="contenedor max-w-3xl! py-14">
      <label className="block">
        <span className="sr-only">{t("buscar")}</span>
        <input type="search" value={busqueda} onChange={(e) => setBusqueda(e.target.value)} placeholder={t("buscar")} className="campo rounded-full!" />
      </label>
      <p role="status" className="mt-6 text-center text-crema/70">{hay ? "" : t("vacio")}</p>
      {grupos.map((g) => (
        <section key={g.titulo} hidden={!g.preguntas.some(coincide)} className="mt-8">
          <h2 className="antetitulo mb-4">{g.titulo}</h2>
          {g.preguntas.map((p) => (
            <Pregunta key={p.q} titulo={p.q} hidden={!coincide(p)}>
              {p.validar && <p className="inline-block rounded-full border border-oro bg-oro/15 px-3 py-1 text-xs font-bold tracking-wider text-oro uppercase">{t("validar")}</p>}
              {p.a.map((parrafo) => <p key={parrafo}><RichText texto={parrafo} /></p>)}
            </Pregunta>
          ))}
        </section>
      ))}
    </div>
  );
}
