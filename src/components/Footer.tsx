import Image from "next/image";
import { useTranslations } from "next-intl";
import { indexable } from "@/config/seo";
import { site } from "@/config/site";
import { Link } from "@/i18n/navigation";
import { Icono } from "./Icono";
import { IconoRed } from "./IconoRed";

export function Footer() {
  const t = useTranslations("pie");
  const enlace = "inline-block py-1 underline-offset-4 hover:underline";
  const fila = `${enlace} !inline-flex items-center gap-2`;
  return (
    <footer className="bg-rojo pb-24 text-sm text-white [&_:focus-visible]:outline-white">
      <div aria-hidden className="h-8 bg-white bg-[url(/media/flores.jpg)] bg-contain bg-repeat-x" />
      <div className="contenedor grid gap-10 py-16 md:grid-cols-3">
        <div>
          <Image src="/media/logo-blanco.png" alt="DanSa - Danzas y Sabores del Perú" width={600} height={226} sizes="180px" className="mb-5 w-40" />
          <address className="space-y-1 not-italic">
            <a href={site.mapa} target="_blank" rel="noopener" className={fila}><Icono nombre="lugar" className="size-4 shrink-0" />{site.direccion}</a><br />
            <a href={site.telefonoHref} className={fila}><Icono nombre="telefono" className="size-4 shrink-0" />{site.telefono}</a><br />
            <a href={`mailto:${site.correo}`} className={fila}><Icono nombre="correo" className="size-4 shrink-0" />{site.correo}</a>
          </address>
        </div>
        <nav aria-label={t("enlaces")}>
          <h2 className="antetitulo mb-4 !text-white">{t("enlaces")}</h2>
          <ul>
            <li><Link href="/politica-de-privacidad" className={enlace}>{t("privacidad")}</Link></li>
            <li><Link href="/terminos-y-condiciones" className={enlace}>{t("terminos")}</Link></li>
            <li><Link href="/contacto" className={enlace}>{t("reservas")}</Link></li>
          </ul>
        </nav>
        <div className="space-y-3">
          <h2 className="antetitulo mb-4 !text-white">{t("horario")}</h2>
          <p><strong>{t("ingresoEtiqueta")}</strong> {t("ingreso")}<br />{t("inicio")}</p>
          <p><strong>{t("servicioEtiqueta")}</strong> {t("servicio")}</p>
          {/* Aviso oficial (Anexo III, DS 011-2011-PCM): no recortar, recolorear ni redibujar. */}
          <a href={site.reclamaciones} target="_blank" rel="noopener" className="inline-block pt-2 font-semibold">
            <Image src="/media/aviso-libro-reclamaciones.png" alt="" width={475} height={267} className="w-36" />
            <span className="mt-2 block [&:lang(es)]:sr-only">{t("reclamaciones")}</span>
          </a>
        </div>
      </div>
      <div className="contenedor flex flex-wrap items-center justify-between gap-4 border-t border-white/30 pt-6">
        <p>{!indexable && t("maqueta")}</p>
        <ul className="flex gap-3">
          {site.redes.map((r) => (
            <li key={r.nombre}>
              <a href={r.href} target="_blank" rel="noopener" aria-label={r.nombre} title={r.nombre}
                className="grid size-11 place-items-center rounded-full bg-noche text-white transition hover:-translate-y-1 hover:bg-white hover:text-rojo">
                <IconoRed nombre={r.nombre} />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
