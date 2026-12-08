// Ícones próprios dos apps, em SVG. Cada app tem uma cor e um desenho.

const Tile = ({ cor, cor2, children }) => (
  <svg viewBox="0 0 64 64" className="app-icon" aria-hidden="true">
    <defs>
      <linearGradient id={`g-${cor.slice(1)}`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={cor} />
        <stop offset="1" stopColor={cor2} />
      </linearGradient>
    </defs>
    <rect x="2" y="2" width="60" height="60" rx="15" fill={`url(#g-${cor.slice(1)})`} />
    <rect x="2.5" y="2.5" width="59" height="59" rx="14.5" fill="none" stroke="rgba(255,255,255,.22)" />
    {children}
  </svg>
)

export const icones = {
  projetos: (
    <Tile cor="#3E7CB1" cor2="#24557F">
      <path d="M14 22a4 4 0 0 1 4-4h9l4 5h15a4 4 0 0 1 4 4v15a4 4 0 0 1-4 4H18a4 4 0 0 1-4-4z" fill="#DCEBF7" />
      <path d="M14 28h36v14a4 4 0 0 1-4 4H18a4 4 0 0 1-4-4z" fill="#F4F9FD" />
    </Tile>
  ),
  sobre: (
    <Tile cor="#E9EEF0" cor2="#C4CED3">
      <circle cx="32" cy="25" r="8" fill="#173B4F" />
      <path d="M17 47c2-8 8-12 15-12s13 4 15 12" fill="#173B4F" />
    </Tile>
  ),
  experiencia: (
    <Tile cor="#F2A541" cor2="#D07F1E">
      <path d="M22 16v32" stroke="#3A2306" strokeWidth="3" strokeLinecap="round" />
      {[20, 32, 44].map((y) => <circle key={y} cx="22" cy={y} r="4.5" fill="#FFF4E2" stroke="#3A2306" strokeWidth="2.5" />)}
      {[20, 32, 44].map((y, i) => <rect key={y} x="31" y={y - 2.5} width={[18, 13, 16][i]} height="5" rx="2.5" fill="#3A2306" />)}
    </Tile>
  ),
  terminal: (
    <Tile cor="#1D3240" cor2="#0C1A23">
      <path d="M17 24l9 8-9 8" fill="none" stroke="#4FC3B5" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M31 41h15" stroke="#E6EFF0" strokeWidth="4" strokeLinecap="round" />
    </Tile>
  ),
  dashboard: (
    <Tile cor="#4FC3B5" cor2="#2B8F84">
      <rect x="15" y="34" width="7" height="14" rx="2" fill="#0E2433" />
      <rect x="26" y="26" width="7" height="22" rx="2" fill="#0E2433" />
      <rect x="37" y="30" width="7" height="18" rx="2" fill="#0E2433" />
      <path d="M15 24l11-7 11 5 12-8" fill="none" stroke="#FFF6E5" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </Tile>
  ),
  contato: (
    <Tile cor="#D9584E" cor2="#A83A33">
      <rect x="13" y="19" width="38" height="27" rx="5" fill="#FDF1EF" />
      <path d="M15 22l17 13 17-13" fill="none" stroke="#A83A33" strokeWidth="3" strokeLinejoin="round" />
    </Tile>
  ),
  brt: (
    <Tile cor="#6B5BB5" cor2="#463A86">
      <rect x="14" y="18" width="36" height="24" rx="6" fill="#F1EEFB" />
      <rect x="18" y="22" width="12" height="9" rx="2" fill="#463A86" />
      <rect x="34" y="22" width="12" height="9" rx="2" fill="#463A86" />
      <circle cx="22" cy="44" r="4" fill="#F1EEFB" /><circle cx="42" cy="44" r="4" fill="#F1EEFB" />
    </Tile>
  ),
}

export const IconeLinkedIn = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path fill="currentColor" d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3zM10 9.5h3.8v1.6h.05c.53-1 1.83-2.05 3.77-2.05C21.6 9.05 22 11.6 22 14.9V21h-4v-5.4c0-1.3 0-2.95-1.8-2.95s-2.08 1.4-2.08 2.86V21H10z"/></svg>
)
export const IconeGitHub = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.08.63-1.33-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02a9.5 9.5 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.93.36.31.68.92.68 1.85v2.75c0 .27.18.58.69.48A10 10 0 0 0 12 2z"/></svg>
)
