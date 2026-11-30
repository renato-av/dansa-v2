import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

export default function NotFound() {
  const t = useTranslations("noEncontrada");
  return (
    <div className="contenedor flex min-h-[80svh] flex-col items-center justify-center pt-24 text-center">
      <h1 className="titulo">{t("titulo")}</h1>
      <Link href="/" className="boton boton-rojo mt-8">{t("volver")}</Link>
    </div>
  );
}
