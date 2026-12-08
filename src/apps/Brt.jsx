import { useEffect, useMemo, useState } from 'react'

// Lê public/data/brt.json, gerado por scripts/brt_snapshot.py a partir do GPS
// público do BRT Rio (no GitHub, um workflow atualiza o arquivo de hora em hora).

let cache = null
export function useBrt() {
  const [dados, setDados] = useState(cache)
  const [erro, setErro] = useState(false)
  useEffect(() => {
    if (cache) return
    let vivo = true
    fetch(`./data/brt.json?t=${Date.now()}`)
      .then((r) => { if (!r.ok) throw new Error(r.status); return r.json() })
      .then((d) => { cache = d; if (vivo) setDados(d) })
      .catch(() => vivo && setErro(true))
    return () => { vivo = false }
  }, [])
  return { dados, erro }
}

const hora = (iso) => new Date(iso).toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })
const num = (n) => n.toLocaleString('pt-BR')

// Caixa que enquadra a malha do BRT (proporção real de km na latitude do Rio).
const LAT = [-23.03, -22.8], LON = [-43.72, -43.16]
const projetar = (la, lo, W, H) => [((lo - LON[0]) / (LON[1] - LON[0])) * W, ((LAT[1] - la) / (LAT[1] - LAT[0])) * H]

// Minimapa simples para o widget.
export function MiniMapa({ pontos, altura = 120 }) {
  const W = 300, H = altura
  return (
    <svg className="minimapa" viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Posição dos BRTs no mapa do Rio">
      {pontos.map(([la, lo, vel], i) => {
        const [x, y] = projetar(la, lo, W, H)
        if (x < 0 || x > W || y < 0 || y > H) return null
        return <circle key={i} cx={x.toFixed(1)} cy={y.toFixed(1)} r={vel > 3 ? 1.9 : 1.4} fill={vel > 3 ? 'var(--acento)' : 'rgba(120,120,120,.45)'} />
      })}
    </svg>
  )
}

// Mapa interativo: ônibus em movimento pulsam; passar o mouse mostra linha e velocidade.
export function MapaBrt({ dados, linha = null, compacto = false }) {
  const W = 600, H = 268
  const [foco, setFoco] = useState(null)
  return (
    <div className={`mapa${compacto ? ' mapa--compacto' : ''}`}>
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Mapa com ${dados.frota} BRTs`}>
        <defs>
          <radialGradient id="brilho"><stop offset="0" stopColor="var(--acento)" stopOpacity=".55" /><stop offset="1" stopColor="var(--acento)" stopOpacity="0" /></radialGradient>
        </defs>
        {dados.pontos.map(([la, lo, vel, l], i) => {
          const [x, y] = projetar(la, lo, W, H)
          if (x < 0 || x > W || y < 0 || y > H) return null
          const mov = vel > 3
          const apagado = linha && l !== linha
          return (
            <g key={i} className={`onibus${mov ? ' is-mov' : ''}${apagado ? ' is-apagado' : ''}`} style={{ '--atraso': `${(i % 17) * 0.18}s` }}
              onMouseEnter={() => !compacto && setFoco({ x, y, vel, l })} onMouseLeave={() => setFoco(null)}>
              {mov && !apagado && <circle cx={x} cy={y} r="7" fill="url(#brilho)" className="onibus__halo" />}
              <circle cx={x} cy={y} r={mov ? 2.4 : 1.7} className="onibus__ponto" />
              {!compacto && <circle cx={x} cy={y} r="7" fill="transparent" />}
            </g>
          )
        })}
      </svg>
      {foco && (
        <div className="mapa__dica" style={{ left: `${(foco.x / W) * 100}%`, top: `${(foco.y / H) * 100}%` }}>
          Linha {foco.l}<br /><span>{foco.vel > 3 ? `${foco.vel} km/h` : 'parado'}</span>
        </div>
      )}
    </div>
  )
}

export function BrtWidget({ onAbrir }) {
  const { dados, erro } = useBrt()
  return (
    <div className="widget">
      <p className="widget__rotulo">BRT Rio, agora</p>
      <div className="brtw">
        <span className="brtw__icone" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="22" height="22"><rect x="4" y="3" width="16" height="15" rx="3" fill="none" stroke="currentColor" strokeWidth="2" /><path d="M4 11h16M8 21v-3M16 21v-3" stroke="currentColor" strokeWidth="2" /><circle cx="8" cy="14.5" r="1.2" fill="currentColor" /><circle cx="16" cy="14.5" r="1.2" fill="currentColor" /></svg>
        </span>
        <div>
          {dados && <p className="brtw__titulo">{dados.em_movimento} ônibus rodando</p>}
          {dados && <p className="widget__sub">de {dados.frota} com GPS ativo, média de {num(dados.velocidade_media_kmh)} km/h</p>}
          {!dados && <p className="widget__sub">{erro ? 'Sem dados do BRT agora.' : 'Carregando…'}</p>}
        </div>
      </div>
      {dados && <MiniMapa pontos={dados.pontos} altura={70} />}
      <div className="widget__rodape">
        <span className="widget__sub">{dados ? `Atualizado às ${hora(dados.atualizado_em)}` : ''}</span>
        <button className="widget__link" onClick={onAbrir}>Abrir o painel <span aria-hidden="true">→</span></button>
      </div>
    </div>
  )
}

// Letras que "viram" como numa placa de aeroporto.
function Placa({ texto, largura, atraso = 0 }) {
  const chars = texto.padStart(largura, ' ').slice(-largura).split('')
  return (
    <span className="placa">
      {chars.map((c, i) => (
        <span key={i} className="placa__letra" style={{ animationDelay: `${atraso + i * 0.035}s` }}>{c === ' ' ? ' ' : c}</span>
      ))}
    </span>
  )
}

function Velocimetro({ valor, max = 80 }) {
  const frac = Math.min(1, valor / max)
  const ponto = (f, r) => {
    const a = Math.PI * (1 - f)
    return [60 + r * Math.cos(a), 62 - r * Math.sin(a)]
  }
  const arco = (f, r) => {
    const [x0, y0] = ponto(0, r), [x1, y1] = ponto(f, r)
    return `M${x0} ${y0}A${r} ${r} 0 0 1 ${x1} ${y1}`
  }
  return (
    <svg viewBox="0 0 120 74" className="velocimetro" role="img" aria-label={`Velocidade média de ${valor} km/h`}>
      <path d={arco(1, 46)} fill="none" stroke="#2C2C2E" strokeWidth="9" strokeLinecap="round" />
      <path d={arco(Math.max(0.01, frac), 46)} fill="none" stroke="var(--acento)" strokeWidth="9" strokeLinecap="round" />
      {[0, 20, 40, 60, 80].map((v) => {
        const [x, y] = ponto(v / max, 31)
        return <text key={v} x={x} y={y + 3} textAnchor="middle" className="velocimetro__marca">{v}</text>
      })}
      <g className="velocimetro__ponteiro" style={{ transform: `rotate(${frac * 180 - 90}deg)` }}>
        <path d="M60 62L58 60L60 24L62 60Z" fill="#fff" />
      </g>
      <circle cx="60" cy="62" r="4" fill="#fff" />
    </svg>
  )
}

export default function Brt() {
  const { dados, erro } = useBrt()
  const [linha, setLinha] = useState(null)
  const [ordem, setOrdem] = useState('frota')

  const linhas = useMemo(() => {
    if (!dados) return []
    const l = dados.linhas.filter((x) => ordem === 'frota' || x.em_movimento >= 3)
    return [...l].sort((a, b) => (ordem === 'frota' ? b.veiculos - a.veiculos : b.velocidade_media_kmh - a.velocidade_media_kmh)).slice(0, 7)
  }, [dados, ordem])

  if (erro) return <p className="vazio">Não encontrei os dados do BRT. Rode npm run brt para gerar o arquivo.</p>
  if (!dados) return <div className="estacao"><p className="vazio">Ligando o painel…</p></div>

  const sel = linha && dados.linhas.find((l) => l.linha === linha)
  const letreiro = `BRT RIO   ${dados.em_movimento} ÔNIBUS EM MOVIMENTO   ${dados.frota} COM GPS ATIVO   ${dados.linhas_ativas} LINHAS   VELOCIDADE MÉDIA ${num(dados.velocidade_media_kmh)} KM/H   LEITURA DAS ${hora(dados.atualizado_em)}   `

  return (
    <div className="estacao">
      <div className="letreiro" aria-label={letreiro.trim()}>
        <div className="letreiro__faixa" aria-hidden="true"><span>{letreiro}</span><span>{letreiro}</span></div>
      </div>

      <div className="estacao__grade">
        <section className="estacao__mapa">
          <div className="estacao__cab">
            <h3>{sel ? `Linha ${sel.linha}` : 'Todos os BRTs agora'}</h3>
            {sel
              ? <button className="estacao__limpar" onClick={() => setLinha(null)}>Mostrar todas</button>
              : <span>Passe o mouse num ônibus</span>}
          </div>
          <MapaBrt dados={dados} linha={linha} />
          <p className="estacao__legenda"><i className="is-mov" /> em movimento <i /> parado ou na estação</p>
        </section>

        <section className="estacao__lado">
          <div className="estacao__velo">
            <Velocimetro valor={sel ? sel.velocidade_media_kmh : dados.velocidade_media_kmh} />
            <p><strong>{num(sel ? sel.velocidade_media_kmh : dados.velocidade_media_kmh)} km/h</strong><br />velocidade média {sel ? 'da linha' : 'da frota'}</p>
          </div>
          <div className="estacao__nums">
            <div><strong>{sel ? sel.veiculos : dados.frota}</strong><span>com GPS</span></div>
            <div><strong>{sel ? sel.em_movimento : dados.em_movimento}</strong><span>rodando</span></div>
            <div><strong>{sel ? sel.veiculos - sel.em_movimento : dados.parados}</strong><span>parados</span></div>
          </div>
        </section>
      </div>

      <section className="partidas">
        <div className="partidas__cab">
          <h3>Painel de linhas</h3>
          <div className="seg seg--escuro" role="group" aria-label="Ordenar linhas">
            <button aria-pressed={ordem === 'frota'} onClick={() => setOrdem('frota')}>Mais ônibus</button>
            <button aria-pressed={ordem === 'rapidas'} onClick={() => setOrdem('rapidas')}>Mais rápidas</button>
          </div>
        </div>
        <div className="partidas__linhas" key={ordem}>
          <div className="partidas__rotulos" aria-hidden="true"><span>Linha</span><span>Ônibus</span><span>Rodando</span><span>Km/h</span></div>
          {linhas.map((l, i) => (
            <button key={l.linha} className={`partidas__linha${linha === l.linha ? ' is-sel' : ''}`} onClick={() => setLinha(linha === l.linha ? null : l.linha)}
              aria-pressed={linha === l.linha} aria-label={`Linha ${l.linha}: ${l.veiculos} ônibus, ${l.em_movimento} rodando, ${num(l.velocidade_media_kmh)} km/h. Mostrar no mapa`}>
              <Placa texto={l.linha} largura={3} atraso={i * 0.08} />
              <Placa texto={String(l.veiculos)} largura={3} atraso={i * 0.08 + 0.1} />
              <Placa texto={String(l.em_movimento)} largura={3} atraso={i * 0.08 + 0.2} />
              <Placa texto={String(Math.round(l.velocidade_media_kmh))} largura={3} atraso={i * 0.08 + 0.3} />
            </button>
          ))}
        </div>
        <p className="estacao__fonte">Clique numa linha para vê-la no mapa. Dados do GPS público da prefeitura (dados.mobilidade.rio), coletados por um script em Python e atualizados de hora em hora pelo GitHub Actions.</p>
      </section>
    </div>
  )
}
