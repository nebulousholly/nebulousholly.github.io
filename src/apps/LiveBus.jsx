import { useEffect, useMemo, useRef, useState } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { projetos } from '../data'
import { IconeBusca, IconeSeta } from '../Icons'

// LiveBus dentro do portfólio: escolha uma linha do BRT e veja o traçado oficial
// (GTFS da prefeitura) com os ônibus se movendo ao vivo pelo GPS público.

const GPS_URL = import.meta.env.VITE_GPS_URL || './api/gps'
const INTERVALO = 15000
const MAX_ATRASO = 10 * 60 * 1000
const RIO = [-22.93, -43.43]

const normalizar = (t) => t.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
const num = (n) => n.toLocaleString('pt-BR', { maximumFractionDigits: 1 })

// Lê o GPS ao vivo; se a ponte não responder, usa o retrato de hora em hora do site.
function useGps() {
  const [estado, setEstado] = useState({ veiculos: [], aoVivo: null, hora: null })
  useEffect(() => {
    let vivo = true, timer = 0
    const buscar = async () => {
      try {
        const r = await fetch(GPS_URL, { cache: 'no-store' })
        if (!r.ok) throw new Error(r.status)
        const d = await r.json()
        const agora = Date.now()
        const veiculos = (d.veiculos || d)
          .filter((v) => agora - Number(v.dataHora) < MAX_ATRASO && v.latitude < -22.7 && v.latitude > -23.1 && v.longitude < -43.1 && v.longitude > -43.8)
          .map((v) => ({ id: v.codigo, linha: String(v.linha), lat: +v.latitude, lon: +v.longitude, vel: +v.velocidade || 0, dir: +v.direcao || 0, sentido: v.sentido, quando: +v.dataHora }))
        if (vivo) setEstado({ veiculos, aoVivo: true, hora: new Date() })
      } catch {
        try {
          const d = await (await fetch('./data/brt.json')).json()
          const veiculos = d.pontos.map(([lat, lon, vel, linha], i) => ({ id: `s${i}`, linha, lat, lon, vel, dir: null, quando: null }))
          if (vivo) setEstado({ veiculos, aoVivo: false, hora: new Date(d.atualizado_em) })
          return // sem ponte, não adianta repetir
        } catch {
          if (vivo) setEstado((e) => ({ ...e, aoVivo: false }))
        }
      }
      if (vivo) timer = setTimeout(buscar, INTERVALO)
    }
    buscar()
    return () => { vivo = false; clearTimeout(timer) }
  }, [])
  return estado
}

function useLinhas() {
  const [linhas, setLinhas] = useState(null)
  useEffect(() => { fetch('./data/brt_linhas.json').then((r) => r.json()).then(setLinhas).catch(() => setLinhas([])) }, [])
  return linhas
}

const iconeOnibus = (linha, cor, dir) => L.divIcon({
  className: 'lb-onibus',
  iconSize: [30, 30],
  iconAnchor: [15, 15],
  html: `<span class="lb-onibus__seta" style="--cor:${cor};transform:rotate(${dir ?? 0}deg)${dir == null ? ';opacity:0' : ''}"></span><span class="lb-onibus__corpo" style="--cor:${cor}">${linha}</span>`,
})

export default function LiveBus() {
  const linhas = useLinhas()
  const { veiculos, aoVivo, hora } = useGps()
  const [busca, setBusca] = useState('')
  const [sel, setSel] = useState(null)
  const [sentido, setSentido] = useState(0)

  const caixa = useRef(null)
  const mapa = useRef(null)
  const camadas = useRef({ geral: null, rota: null, onibus: new Map() })

  const linha = sel && linhas?.find((l) => l.linha === sel)
  const doSel = useMemo(() => (sel ? veiculos.filter((v) => v.linha === sel) : []), [veiculos, sel])
  const contagem = useMemo(() => {
    const c = {}
    for (const v of veiculos) c[v.linha] = (c[v.linha] || 0) + 1
    return c
  }, [veiculos])

  const lista = useMemo(() => {
    if (!linhas) return []
    const q = normalizar(busca.trim())
    return linhas.filter((l) => !q || normalizar(`${l.linha} ${l.nome} ${l.sentidos.map((s) => s.destino).join(' ')}`).includes(q))
  }, [linhas, busca])

  // Cria o mapa uma vez.
  useEffect(() => {
    const m = L.map(caixa.current, { zoomControl: false, attributionControl: true, preferCanvas: true }).setView(RIO, 11)
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>', maxZoom: 19, className: 'lb-fundo',
    }).addTo(m)
    L.control.zoom({ position: 'bottomright' }).addTo(m)
    mapa.current = m
    const ro = new ResizeObserver(() => m.invalidateSize())
    ro.observe(caixa.current)
    return () => { ro.disconnect(); m.remove(); mapa.current = null }
  }, [])

  // Visão geral: todos os ônibus como pontos (quando nenhuma linha está escolhida).
  useEffect(() => {
    const m = mapa.current
    if (!m) return
    camadas.current.geral?.remove()
    if (sel) return
    const g = L.layerGroup(veiculos.map((v) => L.circleMarker([v.lat, v.lon], {
      radius: 3.2, weight: 0, fillOpacity: 0.85, fillColor: v.vel > 3 ? '#E0463A' : '#8E8E93',
    }).bindTooltip(`Linha ${v.linha}`, { direction: 'top' }).on('click', () => setSel(v.linha))))
    g.addTo(m)
    camadas.current.geral = g
  }, [veiculos, sel])

  // Traçado e estações da linha escolhida.
  useEffect(() => {
    const m = mapa.current
    if (!m) return
    camadas.current.rota?.remove()
    camadas.current.rota = null
    if (!linha) { m.flyTo(RIO, 11, { duration: 0.6 }); return }
    const s = linha.sentidos[Math.min(sentido, linha.sentidos.length - 1)]
    const g = L.layerGroup()
    linha.sentidos.forEach((x) => { if (x !== s) L.polyline(x.tracado, { color: linha.cor, weight: 3, opacity: 0.25 }).addTo(g) })
    L.polyline(s.tracado, { color: '#fff', weight: 9, opacity: 0.9 }).addTo(g)
    const traco = L.polyline(s.tracado, { color: linha.cor, weight: 5 }).addTo(g)
    s.paradas.forEach((p, i) => {
      L.circleMarker([p.lat, p.lon], {
        radius: i === 0 || i === s.paradas.length - 1 ? 6 : 4, color: linha.cor, weight: 2.5, fillColor: '#fff', fillOpacity: 1,
      }).bindTooltip(p.nome, { direction: 'top', offset: [0, -4] }).addTo(g)
    })
    g.addTo(m)
    camadas.current.rota = g
    m.flyToBounds(traco.getBounds(), { padding: [40, 40], duration: 0.8 })
  }, [linha, sentido])

  // Ônibus da linha escolhida: deslizam da posição atual até a nova em 15 s.
  useEffect(() => {
    const m = mapa.current
    if (!m) return
    const mapaOnibus = camadas.current.onibus
    const agora = performance.now()
    const vistos = new Set()
    for (const v of doSel) {
      vistos.add(v.id)
      const atual = mapaOnibus.get(v.id)
      if (!atual) {
        const marcador = L.marker([v.lat, v.lon], { icon: iconeOnibus(v.linha, linha?.cor || '#E0463A', v.dir), zIndexOffset: 1000 })
          .bindTooltip('', { direction: 'top', offset: [0, -14] }).addTo(m)
        mapaOnibus.set(v.id, { marcador, de: [v.lat, v.lon], para: [v.lat, v.lon], t0: agora, v })
      } else {
        const pos = atual.marcador.getLatLng()
        atual.de = [pos.lat, pos.lng]
        atual.para = [v.lat, v.lon]
        atual.t0 = agora
        atual.v = v
        atual.marcador.setIcon(iconeOnibus(v.linha, linha?.cor || '#E0463A', v.dir))
      }
      mapaOnibus.get(v.id).marcador.setTooltipContent(`Ônibus ${v.id}<br>${v.vel > 3 ? `${v.vel} km/h` : 'parado'}`)
    }
    for (const [id, o] of mapaOnibus) if (!vistos.has(id)) { o.marcador.remove(); mapaOnibus.delete(id) }
  }, [doSel, linha])

  // Animação contínua das posições.
  useEffect(() => {
    let raf = 0
    const reduzir = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const passo = () => {
      const t = performance.now()
      for (const o of camadas.current.onibus.values()) {
        const k = reduzir ? 1 : Math.min(1, (t - o.t0) / INTERVALO)
        o.marcador.setLatLng([o.de[0] + (o.para[0] - o.de[0]) * k, o.de[1] + (o.para[1] - o.de[1]) * k])
      }
      raf = requestAnimationFrame(passo)
    }
    raf = requestAnimationFrame(passo)
    return () => cancelAnimationFrame(raf)
  }, [])

  const escolher = (l) => { setSel(l); setSentido(0); setBusca('') }
  const s = linha && linha.sentidos[Math.min(sentido, linha.sentidos.length - 1)]
  const rodando = doSel.filter((v) => v.vel > 3)
  const projeto = projetos.find((p) => p.id === 'livebus')

  return (
    <div className="lb">
      <aside className="lb__painel">
        <header className="lb__topo">
          <strong>LiveBus</strong>
          <span className={`lb__status${aoVivo ? ' is-vivo' : ''}`}>
            <i aria-hidden="true" />
            {aoVivo === null ? 'Conectando' : aoVivo ? 'Ao vivo' : `Leitura das ${hora?.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }) ?? '--'}`}
          </span>
        </header>

        {!linha && (
          <>
            <label className="busca lb__busca">
              <IconeBusca />
              <input type="search" placeholder="Qual ônibus? Linha ou destino" value={busca} onChange={(e) => setBusca(e.target.value)} aria-label="Buscar linha do BRT" autoFocus />
            </label>
            <p className="lb__dica">{veiculos.length ? `${veiculos.length} BRTs no mapa agora. Escolha uma linha:` : 'Carregando os ônibus…'}</p>
            <ul className="lb__linhas">
              {linhas === null && <li className="vazio">Carregando linhas…</li>}
              {lista.map((l) => (
                <li key={l.linha}>
                  <button onClick={() => escolher(l.linha)}>
                    <span className="lb__num" style={{ '--cor': l.cor }}>{l.linha}</span>
                    <span className="lb__nome">{l.nome}<small>{contagem[l.linha] ? `${contagem[l.linha]} ônibus agora` : 'Sem ônibus agora'}</small></span>
                  </button>
                </li>
              ))}
              {linhas && lista.length === 0 && <li className="vazio">Nenhuma linha com “{busca}”. Tente um bairro, como Alvorada ou Santa Cruz.</li>}
            </ul>
          </>
        )}

        {linha && (
          <div className="lb__linha">
            <button className="lb__voltar" onClick={() => setSel(null)}>‹ Todas as linhas</button>
            <div className="lb__cab">
              <span className="lb__num lb__num--grande" style={{ '--cor': linha.cor }}>{linha.linha}</span>
              <h3>{linha.nome}</h3>
            </div>
            {linha.sentidos.length > 1 && (
              <div className="seg lb__sentidos" role="group" aria-label="Sentido">
                {linha.sentidos.map((x, i) => (
                  <button key={x.direcao} aria-pressed={sentido === i} onClick={() => setSentido(i)}>Para {x.destino}</button>
                ))}
              </div>
            )}
            <dl className="lb__nums">
              <div><dt>ônibus agora</dt><dd>{doSel.length}</dd></div>
              <div><dt>em movimento</dt><dd>{rodando.length}</dd></div>
              <div><dt>km/h em média</dt><dd>{rodando.length ? num(rodando.reduce((a, v) => a + v.vel, 0) / rodando.length) : '--'}</dd></div>
            </dl>
            <p className="lb__rotulo">{s.paradas.length} estações</p>
            <ol className="lb__paradas" style={{ '--cor': linha.cor }}>
              {s.paradas.map((p, i) => (
                <li key={`${p.nome}${i}`}>
                  <button onClick={() => mapa.current?.flyTo([p.lat, p.lon], 15, { duration: 0.6 })}>{p.nome}</button>
                </li>
              ))}
            </ol>
          </div>
        )}

        <footer className="lb__rodape">
          {aoVivo === false && <p>O GPS ao vivo não está disponível aqui; os ônibus mostram a última leitura salva.</p>}
          <a href={projeto.link} target="_blank" rel="noreferrer">Código do LiveBus no GitHub <IconeSeta /></a>
        </footer>
      </aside>
      <div className="lb__mapa" ref={caixa} />
    </div>
  )
}
