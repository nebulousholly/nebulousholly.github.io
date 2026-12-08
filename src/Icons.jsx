// Ícones dos apps no estilo de ícones de sistema (pasta, documento, terminal...),
// desenhados em SVG para este portfólio.

const Svg = ({ children, id }) => (
  <svg viewBox="0 0 64 64" className="app-icon" aria-hidden="true" data-icone={id}>{children}</svg>
)

export const icones = {
  projetos: (
    <Svg id="projetos">
      <defs>
        <linearGradient id="pasta-a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7DC0F5" /><stop offset="1" stopColor="#3D8DE0" /></linearGradient>
        <linearGradient id="pasta-b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#A9D7FB" /><stop offset="1" stopColor="#5AA6EE" /></linearGradient>
      </defs>
      <path d="M5 15a4 4 0 0 1 4-4h15l5 5h26a4 4 0 0 1 4 4v29a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4z" fill="url(#pasta-a)" />
      <path d="M5 23a4 4 0 0 1 4-4h46a4 4 0 0 1 4 4v26a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4z" fill="url(#pasta-b)" />
      <path d="M5 24h54" stroke="#fff" strokeOpacity=".55" />
    </Svg>
  ),
  sobre: (
    <Svg id="sobre">
      <path d="M14 5h26l12 12v40a3 3 0 0 1-3 3H14a3 3 0 0 1-3-3V8a3 3 0 0 1 3-3z" fill="#FBFBFA" stroke="#D7D7D3" />
      <path d="M40 5v9a3 3 0 0 0 3 3h9" fill="#ECECE8" stroke="#D7D7D3" />
      <circle cx="31.5" cy="27" r="6" fill="#9AA3AD" />
      <path d="M21 44c1.5-6 5.5-9 10.5-9s9 3 10.5 9z" fill="#9AA3AD" />
      <path d="M19 50h25M19 54h18" stroke="#C9CDD2" strokeWidth="2" strokeLinecap="round" />
    </Svg>
  ),
  experiencia: (
    <Svg id="experiencia">
      <rect x="10" y="7" width="44" height="52" rx="4" fill="#FFF8E6" stroke="#E2D3A8" />
      <rect x="10" y="7" width="44" height="9" rx="4" fill="#F0B43C" />
      <path d="M10 13h44" stroke="#F0B43C" strokeWidth="3" />
      <path d="M21 22v30" stroke="#C9B37E" strokeWidth="2" />
      {[25, 36, 47].map((y, i) => (
        <g key={y}>
          <circle cx="21" cy={y} r="3.5" fill={i === 0 ? '#E2731F' : '#FFF8E6'} stroke="#E2731F" strokeWidth="2" />
          <path d={`M29 ${y - 2}h${[18, 14, 16][i]}M29 ${y + 2.5}h${[11, 15, 9][i]}`} stroke="#B8A67A" strokeWidth="2" strokeLinecap="round" />
        </g>
      ))}
    </Svg>
  ),
  terminal: (
    <Svg id="terminal">
      <rect x="5" y="8" width="54" height="48" rx="9" fill="#24272C" stroke="#0E0F11" />
      <rect x="5.5" y="8.5" width="53" height="47" rx="8.5" fill="none" stroke="#fff" strokeOpacity=".12" />
      <circle cx="13" cy="16" r="2" fill="#F2625A" /><circle cx="19" cy="16" r="2" fill="#F6BE3B" /><circle cx="25" cy="16" r="2" fill="#5FC753" />
      <path d="M14 29l7 6-7 6" fill="none" stroke="#7EE08A" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M26 43h14" stroke="#E8EAEE" strokeWidth="3" strokeLinecap="round" />
    </Svg>
  ),
  dashboard: (
    <Svg id="dashboard">
      <rect x="5" y="5" width="54" height="54" rx="13" fill="#FDFDFC" stroke="#DADAD5" />
      <rect x="14" y="34" width="7" height="15" rx="2" fill="#4E8FE8" />
      <rect x="24.5" y="25" width="7" height="24" rx="2" fill="#F0A93B" />
      <rect x="35" y="30" width="7" height="19" rx="2" fill="#3FB68B" />
      <rect x="45.5" y="18" width="5" height="31" rx="2" fill="#E25D4F" />
      <path d="M13 21l10-5 10 4 13-8" fill="none" stroke="#7B55D6" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  ),
  brt: (
    <Svg id="brt">
      <defs><linearGradient id="brt-a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#3FCF8E" /><stop offset="1" stopColor="#1D9A63" /></linearGradient></defs>
      <rect x="5" y="5" width="54" height="54" rx="13" fill="url(#brt-a)" />
      <rect x="15" y="15" width="34" height="30" rx="6" fill="#F4FFF9" />
      <rect x="19" y="20" width="12" height="10" rx="2" fill="#1D9A63" /><rect x="33" y="20" width="12" height="10" rx="2" fill="#1D9A63" />
      <circle cx="22" cy="38" r="2.4" fill="#F0A93B" /><circle cx="42" cy="38" r="2.4" fill="#F0A93B" />
      <rect x="18" y="45" width="6" height="5" rx="1.5" fill="#F4FFF9" /><rect x="40" y="45" width="6" height="5" rx="1.5" fill="#F4FFF9" />
    </Svg>
  ),
  contato: (
    <Svg id="contato">
      <defs><linearGradient id="env-a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6CB8F7" /><stop offset="1" stopColor="#2F7FDB" /></linearGradient></defs>
      <rect x="5" y="14" width="54" height="38" rx="5" fill="url(#env-a)" />
      <path d="M7 17l25 19 25-19" fill="none" stroke="#fff" strokeWidth="3" strokeLinejoin="round" />
      <path d="M7 50l18-15M57 50L39 35" stroke="#fff" strokeOpacity=".5" strokeWidth="2" />
    </Svg>
  ),
}

const I = ({ d, children }) => (
  <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true">{d ? <path fill="currentColor" d={d} /> : children}</svg>
)
export const IconeLinkedIn = () => <I d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3zM10 9.5h3.8v1.6h.05c.53-1 1.83-2.05 3.77-2.05C21.6 9.05 22 11.6 22 14.9V21h-4v-5.4c0-1.3 0-2.95-1.8-2.95s-2.08 1.4-2.08 2.86V21H10z" />
export const IconeGitHub = () => <I d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.08.63-1.33-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02a9.5 9.5 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.93.36.31.68.92.68 1.85v2.75c0 .27.18.58.69.48A10 10 0 0 0 12 2z" />
export const IconeEmail = () => <I><rect x="3" y="5" width="18" height="14" rx="2" fill="none" stroke="currentColor" strokeWidth="2" /><path d="M4 7l8 6 8-6" fill="none" stroke="currentColor" strokeWidth="2" /></I>
export const IconeCadeado = () => <I><rect x="5" y="11" width="14" height="10" rx="2" fill="currentColor" /><path d="M8 11V8a4 4 0 0 1 8 0v3" fill="none" stroke="currentColor" strokeWidth="2.4" /></I>
export const IconeBusca = () => <I><circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" strokeWidth="2.2" /><path d="M15.5 15.5L21 21" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" /></I>
export const IconeSeta = () => <I><path d="M7 17L17 7M9 7h8v8" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></I>
export const Logo = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
    <rect x="1" y="1" width="22" height="22" rx="6" fill="var(--acento)" />
    <path d="M5 16c2.5-1 3.5-6 6-6s3 4 5.5 4 2.5-4 3.5-5" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
  </svg>
)
