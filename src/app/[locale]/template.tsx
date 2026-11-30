/** Cambio de escena entre páginas. Solo opacidad, para no romper elementos fijos. */
export default function Template({ children }: { children: React.ReactNode }) {
  return <div className="escena">{children}</div>;
}
