const redes = {
  Facebook: <path fill="currentColor" d="M14 8.6V6.9c0-.8.3-1.3 1.5-1.3h1.600V2.600c-.3 0-1.300-.1-2.400-.1-2.400 0-4 1.400-4 4.100v2H8v3.300h2.700v9.600H14v-9.600h2.700l.4-3.300z" />,
  Instagram: (
    <g fill="none" stroke="currentColor" strokeWidth="1.9">
      <rect x="3" y="3" width="18" height="18" rx="5.500" />
      <circle cx="12" cy="12" r="4.200" />
      <circle cx="17.300" cy="6.700" r=".6" fill="currentColor" />
    </g>
  ),
  TikTok: <path fill="currentColor" d="M13.200 2.500h3.300c.2 2.400 2 4.300 4.500 4.500v3.300a8 8 0 0 1-4.500-1.400v6.600a6 6 0 1 1-6-6c.3 0 .7 0 1 .1v3.400a2.700 2.700 0 1 0 1.700 2.500z" />,
};

export function IconoRed({ nombre }: { nombre: keyof typeof redes }) {
  return <svg viewBox="0 0 24 24" className="size-5" aria-hidden>{redes[nombre]}</svg>;
}
