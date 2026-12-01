"use client";

import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import { idiomas, nav, site } from "@/config/site";
import { Link, usePathname, useRouter } from "@/i18n/navigation";

function Idiomas() {
  const t = useTranslations("nav");
  const actual = useLocale();
  const ruta = usePathname();
  const router = useRouter();
  return (
    <>
    {/* En pantallas táctiles, un desplegable nativo: más fácil de acertar con el dedo. */}
    {/* Flecha propia: la de iOS sale oscura sobre este fondo y deja un hueco. */}
    <div className="relative shrink-0 lg:hidden">
      <select aria-label={t("idioma")} value={actual} onChange={(e) => router.replace(ruta, { locale: e.target.value as typeof actual })}
        className="h-11 appearance-none rounded-full border border-crema/25 bg-noche pr-7 pl-3.5 text-base font-bold text-crema">
        {idiomas.map(({ codigo, etiqueta }) => (
          <option key={codigo} value={codigo} lang={codigo}>{etiqueta}</option>
        ))}
      </select>
      <svg viewBox="0 0 12 8" aria-hidden className="pointer-events-none absolute top-1/2 right-3 h-2 w-3 -translate-y-1/2 text-oro" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="m1.5 1.5 4.5 4.5 4.5-4.5" />
      </svg>
    </div>
    <ul aria-label={t("idioma")} className="flex items-center text-xs font-bold max-lg:hidden">
      {idiomas.map(({ codigo, etiqueta, nombre }) => (
        <li key={codigo}>
          <Link href={ruta} locale={codigo} lang={codigo} title={nombre} aria-current={codigo === actual ? "true" : undefined}
            className={`block min-w-6 px-1.5 py-2 text-center whitespace-nowrap ${codigo === actual ? "text-oro" : "text-crema/80 hover:text-oro"}`}>
            {etiqueta}
          </Link>
        </li>
      ))}
    </ul>
    </>
  );
}

export function Header() {
  const t = useTranslations("nav");
  const ruta = usePathname();
  const [abierto, setAbierto] = useState(false);
  const [solido, setSolido] = useState(false);

  // El telón es solo para quien entra por la portada.
  useEffect(() => {
    if (ruta !== "/") document.documentElement.classList.add("telon-visto");
  }, [ruta]);

  useEffect(() => {
    const alDesplazar = () => setSolido(window.scrollY > 24);
    alDesplazar();
    window.addEventListener("scroll", alDesplazar, { passive: true });
    return () => window.removeEventListener("scroll", alDesplazar);
  }, []);

  useEffect(() => {
    if (!abierto) return;
    const tecla = (e: KeyboardEvent) => e.key === "Escape" && setAbierto(false);
    window.addEventListener("keydown", tecla);
    return () => window.removeEventListener("keydown", tecla);
  }, [abierto]);

  const enlaces = nav.map(({ key, href }) => (
    <Link key={key} href={href} onClick={() => setAbierto(false)} aria-current={ruta === href ? "page" : undefined}
      className="py-2 text-sm font-semibold text-crema/85 transition-colors hover:text-oro aria-[current=page]:text-oro">
      {t(key)}
    </Link>
  ));

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${solido || abierto ? "bg-noche/92 shadow-lg backdrop-blur" : "bg-gradient-to-b from-black/80 to-transparent"}`}>
      <div className="mx-auto flex h-[4.5rem] max-w-[90rem] items-center gap-2 px-3 sm:gap-4 sm:px-6">
        <Link href="/" className="mr-auto shrink-0" onClick={() => setAbierto(false)}>
          <Image src="/media/logo-blanco.png" alt="DanSa - Danzas y Sabores del Perú" width={600} height={226} sizes="140px" loading="eager" className="w-[4.5rem] sm:w-28" />
        </Link>
        <nav aria-label={t("principal")} className="hidden gap-7 lg:flex">{enlaces}</nav>
        <a href={site.comprarCabecera} target="_blank" rel="noopener" className="boton boton-rojo !min-h-10 !px-4 !py-2 text-sm max-sm:!px-3 lg:ml-4">
          {t("comprar")}
        </a>
        <Idiomas />
        <button type="button" onClick={() => setAbierto(!abierto)} aria-expanded={abierto} aria-controls="menu-movil" aria-label={abierto ? t("cerrar") : t("menu")} className="grid h-10 w-8 place-items-center text-2xl sm:w-10 lg:hidden">
          {abierto ? "✕" : "☰"}
        </button>
      </div>
      {abierto && (
        <nav id="menu-movil" aria-label={t("principal")} className="entrada flex flex-col gap-2 border-t border-crema/10 px-6 py-4 lg:hidden">{enlaces}</nav>
      )}
    </header>
  );
}
