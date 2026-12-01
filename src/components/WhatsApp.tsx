import { useTranslations } from "next-intl";
import { site } from "@/config/site";

export function WhatsApp() {
  const t = useTranslations("whatsapp");
  return (
    <a href={`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(t("mensaje"))}`} target="_blank" rel="noopener" aria-label={t("etiqueta")}
      className="flotante fixed right-4 bottom-4 z-40 grid size-14 max-sm:size-12 place-items-center rounded-full bg-[#25d366] text-white shadow-xl transition-transform hover:scale-110">
      <svg viewBox="0 0 24 24" className="size-7" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
        <path d="M3.5 20.5l1.3-4.2a8.5 8.5 0 1 1 3 3z" strokeLinejoin="round" />
        <path d="M9 8.5c0 3.5 3 6.5 6.5 6.5l1-1.5-2.3-1-.9 1c-1.3-.5-2.3-1.5-2.8-2.8l1-.9-1-2.3z" fill="currentColor" stroke="none" />
      </svg>
    </a>
  );
}
