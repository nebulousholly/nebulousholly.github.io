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
  curriculo: (
    <Svg id="curriculo">
      <path d="M14 5h26l12 12v40a3 3 0 0 1-3 3H14a3 3 0 0 1-3-3V8a3 3 0 0 1 3-3z" fill="#FBFBFA" stroke="#D7D7D3" />
      <path d="M40 5v9a3 3 0 0 0 3 3h9" fill="#ECECE8" stroke="#D7D7D3" />
      <path d="M18 22h22M18 27h26M18 32h20M18 37h24" stroke="#C9CDD2" strokeWidth="2" strokeLinecap="round" />
      <rect x="8" y="42" width="26" height="12" rx="3" fill="#E0463A" />
      <text x="21" y="51" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#fff" fontFamily="system-ui">CV</text>
    </Svg>
  ),
  certificados: (
    <Svg id="certificados">
      <rect x="6" y="11" width="52" height="38" rx="3" fill="#FFFDF5" stroke="#E3D7B0" />
      <rect x="10" y="15" width="44" height="30" rx="1.5" fill="none" stroke="#E8C66A" strokeWidth="1.5" />
      <path d="M17 23h30M20 29h24M22 35h14" stroke="#C9B37E" strokeWidth="2" strokeLinecap="round" />
      <circle cx="44" cy="44" r="8" fill="#E2A21B" stroke="#fff" strokeWidth="1.5" />
      <path d="M39 50l-2 9 5-3 3 4 1-8M49 50l2 9-5-3" fill="#C9851A" />
      <path d="M40.5 44l2.3 2.3 4.4-4.6" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  ),
  stack: (
    <Svg id="stack">
      <defs><linearGradient id="stk-a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8E8E93" /><stop offset="1" stopColor="#5A5A5F" /></linearGradient></defs>
      <rect x="5" y="5" width="54" height="54" rx="13" fill="url(#stk-a)" />
      {[[18, 30], [32, 18], [46, 38]].map(([x, y]) => (
        <g key={x}><path d={`M${x} 14v36`} stroke="#3A3A3C" strokeWidth="3" strokeLinecap="round" /><rect x={x - 5} y={y - 3} width="10" height="7" rx="2" fill="#F2F2F7" /></g>
      ))}
    </Svg>
  ),
  estudos: (
    <Svg id="estudos">
      <rect x="9" y="5" width="46" height="54" rx="6" fill="#FFF7D6" stroke="#E7D48C" />
      <path d="M9 11a6 6 0 0 1 6-6h34a6 6 0 0 1 6 6v6H9z" fill="#F7C744" />
      <path d="M16 27h32M16 34h32M16 41h24M16 48h18" stroke="#D8C27A" strokeWidth="2" strokeLinecap="round" />
    </Svg>
  ),
  posts: (
    <Svg id="posts">
      <rect x="8" y="6" width="44" height="52" rx="4" fill="#FBFBFA" stroke="#D7D7D3" />
      <rect x="14" y="12" width="32" height="14" rx="2" fill="#0A66C2" opacity=".9" />
      <path d="M14 33h32M14 39h26M14 45h20" stroke="#C9CDD2" strokeWidth="2" strokeLinecap="round" />
      <path d="M41 52l13-13 4 4-13 13-6 2z" fill="#F0A93B" stroke="#B8761A" strokeWidth="1.2" strokeLinejoin="round" />
    </Svg>
  ),
  livebus: (
    <Svg id="livebus">
      <rect x="5" y="5" width="54" height="54" rx="13" fill="#F4F7F6" stroke="#D5DCDA" />
      <path d="M5 40c12-4 16-16 28-14s14 12 26 6" fill="none" stroke="#9FD8C9" strokeWidth="5" />
      <path d="M5 22c14 2 20 14 34 10" fill="none" stroke="#C7DDF5" strokeWidth="4" />
      <path d="M32 46s-11-11-11-19a11 11 0 0 1 22 0c0 8-11 19-11 19z" fill="#E0463A" />
      <circle cx="32" cy="27" r="4.5" fill="#fff" />
    </Svg>
  ),
  fotos: (
    <Svg id="fotos">
      <rect x="5" y="5" width="54" height="54" rx="13" fill="#fff" stroke="#E0E0DC" />
      {['#F2625A', '#F6A23B', '#F6D63B', '#5FC753', '#3FB8D8', '#4E7BE8', '#9B5DE5', '#E8569A'].map((c, i) => (
        <ellipse key={c} cx="32" cy="20" rx="6" ry="11" fill={c} opacity=".85" transform={`rotate(${i * 45} 32 32)`} style={{ mixBlendMode: 'multiply' }} />
      ))}
    </Svg>
  ),
  fundo: (
    <Svg id="fundo">
      <defs>
        <linearGradient id="fdo-a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F3D38A" /><stop offset="1" stopColor="#E0B04F" /></linearGradient>
        <linearGradient id="fdo-b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F8E1A6" /><stop offset="1" stopColor="#EDC266" /></linearGradient>
      </defs>
      <path d="M5 15a4 4 0 0 1 4-4h15l5 5h26a4 4 0 0 1 4 4v29a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4z" fill="url(#fdo-a)" />
      <path d="M5 23a4 4 0 0 1 4-4h46a4 4 0 0 1 4 4v26a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4z" fill="url(#fdo-b)" />
      <path d="M13 46c6-8 10-4 14-9s8-6 12 0 8 6 12 2" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" opacity=".8" />
    </Svg>
  ),
  config: (
    <Svg id="config">
      <defs><linearGradient id="cfg-a" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#A2A2A7" /><stop offset="1" stopColor="#6C6C71" /></linearGradient></defs>
      <rect x="5" y="5" width="54" height="54" rx="13" fill="url(#cfg-a)" />
      <g transform="translate(32 32)">
        {[...Array(8)].map((_, i) => <rect key={i} x="-4" y="-20" width="8" height="9" rx="2" fill="#3A3A3C" transform={`rotate(${i * 45})`} />)}
        <circle r="14" fill="#3A3A3C" /><circle r="9" fill="#D1D1D6" /><circle r="4" fill="#3A3A3C" />
      </g>
    </Svg>
  ),
  lixeira: (
    <Svg id="lixeira">
      <defs>
        <linearGradient id="lx-corpo" x1="0" x2="1">
          <stop offset="0" stopColor="#C9CFD4" />
          <stop offset="0.45" stopColor="#F4F6F7" />
          <stop offset="1" stopColor="#B9C0C6" />
        </linearGradient>
        <linearGradient id="lx-boca" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#8E979E" />
          <stop offset="1" stopColor="#C4CAD0" />
        </linearGradient>
      </defs>
      <path d="M22 13.5l4-5.5 7 3.5-3 5z" fill="#fff" stroke="#C3C8CC" strokeWidth="0.8" />
      <path d="M30 14l6.5-6 5.5 5-4 4.5z" fill="#F7F3E4" stroke="#CFC7A8" strokeWidth="0.8" />
      <path d="M12.5 15.5h39l-4 41.2a3.6 3.6 0 0 1-3.6 3.3H20.1a3.6 3.6 0 0 1-3.6-3.3z" fill="url(#lx-corpo)" stroke="#9EA6AD" strokeWidth="1" />
      <ellipse cx="32" cy="15.5" rx="19.5" ry="3.6" fill="url(#lx-boca)" stroke="#9EA6AD" strokeWidth="1" />
      <g stroke="#8F989F" strokeOpacity="0.55" strokeWidth="1.3" strokeLinecap="round">
        <path d="M19 23l2.6 31.5" /><path d="M25.5 23.5l1.3 31.5" /><path d="M32 24v31.5" /><path d="M38.5 23.5l-1.3 31.5" /><path d="M45 23l-2.6 31.5" />
      </g>
      <path d="M15 24c11 2.6 23 2.6 34 0" fill="none" stroke="#fff" strokeOpacity="0.7" strokeWidth="1" />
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
