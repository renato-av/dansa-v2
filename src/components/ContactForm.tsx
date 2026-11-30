"use client";

import { useTranslations } from "next-intl";
import { useState, type FormEvent } from "react";

const campos = [
  { nombre: "nombre", tipo: "text", auto: "name" },
  { nombre: "email", tipo: "email", auto: "email" },
  { nombre: "telefono", tipo: "tel", auto: "tel" },
  { nombre: "asunto", tipo: "text", auto: "off" },
  { nombre: "mensaje", tipo: "textarea", auto: "off" },
] as const;

/** Maqueta: valida pero no envía ni guarda nada. */
export function ContactForm() {
  const t = useTranslations("contacto.form");
  const [errores, setErrores] = useState<Record<string, string>>({});
  const [listo, setListo] = useState(false);

  const enviar = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formulario = e.currentTarget;
    const datos = new FormData(formulario);
    const fallos: Record<string, string> = {};
    for (const { nombre, tipo } of campos) {
      const valor = String(datos.get(nombre) ?? "").trim();
      if (!valor) fallos[nombre] = t("requerido");
      else if (tipo === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valor)) fallos[nombre] = t("correoInvalido");
    }
    setErrores(fallos);
    const primero = Object.keys(fallos)[0];
    setListo(!primero);
    if (primero) (formulario.elements.namedItem(primero) as HTMLElement).focus();
    else formulario.reset();
  };

  return (
    <form noValidate onSubmit={enviar} onInput={() => setListo(false)} className="grid content-start gap-x-4 p-7 sm:grid-cols-2 sm:p-10">
      <h2 className="font-titulo text-3xl sm:col-span-2">{t("titulo")}</h2>
      {campos.map(({ nombre, tipo, auto }) => {
        const props = { id: nombre, name: nombre, required: true, autoComplete: auto, className: "campo mt-1", placeholder: t(`ejemplos.${nombre}`), "aria-invalid": !!errores[nombre], "aria-describedby": errores[nombre] ? `${nombre}-error` : undefined };
        return (
          <div key={nombre} className={`mt-5 ${nombre === "email" || nombre === "telefono" ? "" : "sm:col-span-2"}`}>
            <label htmlFor={nombre} className="text-sm font-semibold">{t(nombre)}</label>
            {tipo === "textarea" ? <textarea rows={5} {...props} /> : <input type={tipo} {...props} />}
            {errores[nombre] && <p id={`${nombre}-error`} className="mt-1 text-sm text-[#ff8a8f]">{errores[nombre]}</p>}
          </div>
        );
      })}
      <button className="boton boton-rojo mt-6 justify-self-start sm:col-span-2">{t("enviar")}</button>
      <p role="status" className={listo ? "mt-4 sm:col-span-2 rounded-lg border border-oro/50 bg-oro/10 p-4 text-sm" : ""}>{listo ? t("demo") : ""}</p>
    </form>
  );
}
