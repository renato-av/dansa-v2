import Image from "next/image";

export function PageHeader({ antetitulo, titulo, imagen, bajada }: { antetitulo: string; titulo: string; imagen: string; bajada?: string }) {
  return (
    <header className="relative isolate flex min-h-[55svh] items-end overflow-hidden pt-24 pb-14">
      <Image src={imagen} alt="" fill sizes="100vw" fetchPriority="high" loading="eager" className="acercar -z-10 object-cover" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-noche via-noche/60 to-black/40" />
      <div className="contenedor entrada">
        <p className="antetitulo">{antetitulo}</p>
        <h1 className="titulo mt-3">{titulo}</h1>
        {bajada && <p className="mt-4 max-w-xl text-lg text-crema/85">{bajada}</p>}
        <div aria-hidden className="mt-6 h-1 w-24 bg-rojo" />
      </div>
    </header>
  );
}
