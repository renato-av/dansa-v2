/** Texto con enlaces en formato [texto](destino). */
export function RichText({ texto }: { texto: string }) {
  return texto.split(/(\[[^\]]+\]\([^)]+\))/).map((parte, i) => {
    const m = parte.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (!m) return parte;
    const nuevaPestana = /^https?:/.test(m[2]);
    return (
      <a key={i} href={m[2]} target={nuevaPestana ? "_blank" : undefined} rel={nuevaPestana ? "noopener" : undefined} className="font-semibold text-oro underline underline-offset-4">
        {m[1]}
      </a>
    );
  });
}
