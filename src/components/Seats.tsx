import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Reveal } from "./Reveal";

export function Seats() {
  const t = useTranslations("lugar");
  const zonas = [
    { nombre: t("platea"), precio: 130, detalle: t("menu") },
    { nombre: t("mezzanine"), precio: 100, detalle: t("menu") },
    { nombre: t("cultural"), precio: 15, detalle: t("soloShow"), unico: true, nota: t("culturalNota") },
  ];
  return (
    <section className="contenedor py-28 text-center">
      <Reveal>
        <p className="antetitulo">{t("antetitulo")}</p>
        <h2 className="titulo mt-4">{t("titulo")}</h2>
      </Reveal>
      <ul className="mt-12 grid gap-5 md:grid-cols-3">
        {zonas.map((z, i) => (
          <li key={z.nombre}>
            <Reveal retraso={i * 120} className="h-full">
              <div className="h-full rounded-t-[5rem] rounded-b-lg border border-oro/25 px-6 py-10 transition-colors hover:border-oro hover:bg-oro/10">
                <h3 className="font-titulo text-2xl">{z.nombre}</h3>
                <p className={`mt-5 text-sm text-crema/70 ${z.unico ? "invisible" : ""}`}>{t("desde")}</p>
                <p className="font-titulo text-5xl text-oro">US$ {z.precio}</p>
                <p className="mt-4 text-sm text-crema/75">{z.detalle}</p>
                {z.nota && <p className="mt-2 text-sm font-semibold text-oro">{z.nota}</p>}
              </div>
            </Reveal>
          </li>
        ))}
      </ul>
      <Link href="/mapa-de-asientos" className="boton boton-linea mt-10">{t("ver")}</Link>
    </section>
  );
}
