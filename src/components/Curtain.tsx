import Image from "next/image";

/** Se abre solo con CSS (1.5 s) en cada carga de la portada. */
export function Curtain() {
  return (
    <div className="telon" aria-hidden>
      <span /><span />
      <div>
        <Image src="/media/logo-blanco.png" alt="" width={600} height={226} sizes="260px" loading="eager" className="w-60" />
      </div>
    </div>
  );
}
