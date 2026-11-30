import { getTranslations, setRequestLocale } from "next-intl/server";
import { ContactForm } from "@/components/ContactForm";
import { Icono, type NombreIcono } from "@/components/Icono";
import { Llegada } from "@/components/Llegada";
import { Migas } from "@/components/Migas";
import { PageHeader } from "@/components/PageHeader";
import { Reveal } from "@/components/Reveal";
import { metadatos } from "@/config/seo";
import { site } from "@/config/site";
import type { Idioma } from "@/i18n/routing";

export async function generateMetadata({ params }: PageProps<"/[locale]/contacto">) {
  return metadatos((await params).locale, "contacto");
}

function Fila({ icono, titulo, children }: { icono: NombreIcono; titulo: string; children: React.ReactNode }) {
  return (
    <li className="group flex items-start gap-4">
      <span className="grid size-11 shrink-0 place-items-center rounded-full bg-white text-rojo shadow-lg shadow-black/0 transition duration-300 group-focus-within:bg-noche group-focus-within:text-white group-hover:bg-noche group-hover:text-white group-hover:shadow-black/30 motion-safe:group-hover:-translate-y-1 motion-safe:group-hover:scale-110">
        <Icono nombre={icono} className="size-5 motion-safe:group-hover:animate-[meneo_.6s_ease-in-out]" />
      </span>
      <div className="min-w-0 break-words">
        <h3 className="text-xs font-bold tracking-widest uppercase">{titulo}</h3>
        <div className="mt-1">{children}</div>
      </div>
    </li>
  );
}

export default async function Page({ params }: PageProps<"/[locale]/contacto">) {
  const locale = (await params).locale as Idioma;
  setRequestLocale(locale);
  const t = await getTranslations("contacto");
  const pie = await getTranslations("pie");
  const wa = (await getTranslations("whatsapp"))("mensaje");
  const enlace = "underline-offset-4 hover:underline";

  return (
    <>
      <Migas locale={locale} pagina="contacto" />
      <PageHeader antetitulo={t("antetitulo")} titulo={t("titulo")} imagen="/media/cabecera-contacto.jpg" />

      <section className="contenedor py-16">
        <Reveal className="grid overflow-hidden rounded-3xl bg-escena shadow-2xl lg:grid-cols-[1fr_1.25fr]">
          <div className="bg-rojo p-7 text-white sm:p-10 [&_:focus-visible]:outline-white">
            <h2 className="font-titulo text-3xl">{t("directo")}</h2>
            <ul className="mt-8 space-y-6">
              <Fila icono="whatsapp" titulo={t("whatsapp")}>
                <a href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(wa)}`} target="_blank" rel="noopener" className={enlace}>934 268 558</a>
              </Fila>
              <Fila icono="telefono" titulo={t("llamar")}><a href={site.telefonoHref} className={enlace}>{site.telefono}</a></Fila>
              <Fila icono="correo" titulo={t("correo")}><a href={`mailto:${site.correo}`} className={enlace}>{site.correo}</a></Fila>
              <Fila icono="lugar" titulo={t("direccion")}><a href={site.mapa} target="_blank" rel="noopener" className={enlace}>{site.direccion}</a></Fila>
              <Fila icono="reloj" titulo={t("horarioTitulo")}>{pie("servicioEtiqueta")} {pie("servicio")}</Fila>
            </ul>
            <ul className="mt-8 border-t border-white/35 pt-8">
              <Fila icono="edificio" titulo={t("corporativoTitulo")}>
                <span className="flex items-center gap-2"><Icono nombre="usuario" className="size-4 shrink-0" />Sandra Saavedra</span>
                <a href="mailto:ssaavedra@dansa.pe" className="mt-1 flex items-center gap-2 font-bold underline underline-offset-4"><Icono nombre="correo" className="size-4 shrink-0" />ssaavedra@dansa.pe</a>
              </Fila>
            </ul>
          </div>
          <ContactForm />
        </Reveal>
      </section>

      <section className="contenedor pb-24">
        <Reveal>
          <h2 className="titulo">{t("llegada.titulo")}</h2>
          <Llegada />
        </Reveal>
      </section>
    </>
  );
}
