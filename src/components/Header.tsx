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
  return (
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
  );
}

/** En celular los idiomas van dentro del menú, como un interruptor: la marca se desliza y luego cambia el idioma. */
function InterruptorIdiomas() {
  const t = useTranslations("nav");
  const actual = useLocale();
  const ruta = usePathname();
  const router = useRouter();
  const [elegido, setElegido] = useState(actual);
  const posicion = idiomas.findIndex((i) => i.codigo === elegido);

  useEffect(() => {
    if (elegido === actual) return;
    const espera = window.setTimeout(() => router.replace(ruta, { locale: elegido }), 350);
    return () => window.clearTimeout(espera);
  }, [elegido, actual, ruta, router]);

  return (
    <div role="group" aria-label={t("idioma")} className="relative mt-2 grid grid-cols-4 rounded-full border border-crema/20 bg-noche p-1 text-sm font-bold">
      <span aria-hidden style={{ translate: `${posicion * 100}% 0` }}
        className="absolute inset-y-1 left-1 w-[calc(25%-.125rem)] rounded-full bg-oro transition-[translate] duration-300 ease-out motion-reduce:transition-none" />
      {idiomas.map(({ codigo, etiqueta, nombre }) => (
        <button key={codigo} type="button" lang={codigo} title={nombre} aria-pressed={codigo === elegido} onClick={() => setElegido(codigo)}
          className={`relative h-11 rounded-full transition-colors duration-300 ${codigo === elegido ? "text-noche" : "text-crema/80"}`}>
          {etiqueta}
        </button>
      ))}
    </div>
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
        <nav id="menu-movil" aria-label={t("principal")} className="entrada flex flex-col gap-2 border-t border-crema/10 px-6 py-4 lg:hidden">
          {enlaces}
          <InterruptorIdiomas />
        </nav>
      )}
    </header>
  );
}
