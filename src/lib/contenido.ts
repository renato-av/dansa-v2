export type Preguntas = { grupos: { titulo: string; preguntas: { q: string; a: string[]; validar?: boolean }[] }[] };
export type Legal = { secciones: { titulo?: string; bloques: (string | string[])[] }[] };

export async function leerContenido<T>(locale: string, nombre: "preguntas" | "privacidad" | "terminos"): Promise<T> {
  return (await import(`../../content/${locale}/${nombre}.json`)).default as T;
}
